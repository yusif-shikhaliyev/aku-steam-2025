# Camp / Tour / Outdoor Festival SaaS PWA — Arxitektura və Database Sxemi

## Addım 1 — Tələblərin təsdiqi və təklif olunan texnoloji stack

### Tələblərin anlaşıldığının təsdiqi
Bu layihədə çox-tenant (workspace-based) SaaS məntiqi qurulur:
- Hər düşərgə/tur/festival ayrıca **Workspace (Camp)** yaradır.
- İstifadəçilər unikal kod/QR ilə həmin workspace-ə qoşulur.
- Rol əsaslı görünürlük və səlahiyyət var: **Admin, Staff, Team Leader, Member**.
- Real-time lokasiya izləmə, agenda idarəetməsi, push bildiriş/messaging, admin tərəfindən aktiv/passiv edilən **dinamik SOS** funksiyası tələb olunur.
- Tətbiq **PWA** olmalı, offline agenda və əsas UI cache dəstəklənməlidir.

### Tövsiyə olunan ideal stack (Production üçün)

#### Frontend
- **Next.js 14+ (App Router, TypeScript)**
- **TailwindCSS + shadcn/ui** (sürətli və təmiz UI)
- **PWA**: `next-pwa` və Service Worker strategiyası (offline shell + agenda cache)
- **State/Data fetching**: TanStack Query + Zustand (local session state)
- **Maps**: Mapbox GL JS (cost və flexibility balansına görə)

#### Backend / Realtime / Auth
- **Supabase** (ideal seçim):
  - Postgres (relational model, auditability)
  - **Row Level Security (RLS)** ilə rol/komanda görünürlüyü
  - Realtime subscriptions (locations, messages, alerts)
  - Auth (email/password, magic link, OAuth mümkündür)
  - Storage (fayl/attachment)
  - Edge Functions (SOS escalation, scheduled jobs)

> Alternativ: Firebase də mümkündür, amma bu use-case üçün rol + iyerarxiya + filtrli görünürlükdə Supabase + RLS daha nəzarətli və genişlənəndir.

#### Notifications
- **Firebase Cloud Messaging (FCM)** web push üçün
- Supabase Edge Function vasitəsilə rol/qrup əsaslı fan-out dispatch

#### Background location strategy
- Web məhdudiyyətlərinə görə tam native background tracking çətindir.
- Praktik həll:
  - PWA foreground/periodic sync olduqda location göndərir.
  - Telefon ekranı açıq olmasa da mümkün interval üçün Background Sync + push-triggered refresh istifadə olunur (browser dəstəyindən asılı).
  - Kritik use-case üçün gələcəkdə Capacitor wrapper (hybrid app) planı saxlanılır.

#### Observability & DevOps
- Sentry (frontend/backend error tracking)
- Vercel (frontend hosting)
- Supabase managed infra
- GitHub Actions (lint/test/build)

### Təklif olunan qovluq strukturu

```txt
camp-pwa/
  apps/
    web/                         # Next.js PWA app
      src/
        app/
          (auth)/
          (dashboard)/
            [workspaceSlug]/
              map/
              agenda/
              teams/
              messages/
              settings/
          api/                   # Next route handlers (minimum)
        components/
          ui/
          map/
          agenda/
          messaging/
          sos/
        features/
          auth/
          workspace/
          tracking/
          agenda/
          messaging/
          sos/
        lib/
          supabase/
          rls/
          geo/
          push/
        hooks/
        store/
        styles/
        workers/                 # service worker helpers
      public/
      tests/
  packages/
    ui/                          # shared design system
    config/                      # eslint, tsconfig, tailwind presets
    types/                       # shared domain types
    utils/
  supabase/
    migrations/
    functions/
      send-push/
      sos-escalation/
      cleanup-locations/
    seed/
  docs/
    architecture.md
    rls-policy-matrix.md
```

---

## Addım 2 — Database sxemi (Supabase/Postgres)

Aşağıdakı sxem workspace-first və RBAC modelinə uyğun qurulub.

### 1) `workspaces` (Camp/Tour/Festival tenant)
- `id` (uuid, pk)
- `name` (text)
- `slug` (text, unique)
- `workspace_code` (text, unique, short join code)
- `qr_invite_token` (text, unique)
- `type` (enum: `camp | tour | festival`)
- `timezone` (text)
- `status` (enum: `active | archived`)
- `created_by` (uuid, fk -> auth.users)
- `created_at`, `updated_at`

### 2) `workspace_members`
- `id` (uuid, pk)
- `workspace_id` (uuid, fk -> workspaces)
- `user_id` (uuid, fk -> auth.users)
- `role` (enum: `admin | staff | team_leader | member`)
- `team_id` (uuid, nullable, fk -> teams)
- `permissions` (jsonb, nullable; granular overrides)
- `joined_via` (enum: `code | qr | invite`)
- `is_active` (bool)
- `created_at`, `updated_at`
- **unique**: (`workspace_id`, `user_id`)

### 3) `profiles`
- `user_id` (uuid, pk, fk -> auth.users)
- `full_name` (text)
- `phone` (text)
- `avatar_url` (text)
- `preferred_lang` (text)
- `created_at`, `updated_at`

### 4) `teams`
- `id` (uuid, pk)
- `workspace_id` (uuid, fk -> workspaces)
- `name` (text)
- `leader_member_id` (uuid, fk -> workspace_members)
- `color` (text)
- `created_at`, `updated_at`

### 5) `locations`
- `id` (bigserial, pk)
- `workspace_id` (uuid, fk -> workspaces)
- `member_id` (uuid, fk -> workspace_members)
- `team_id` (uuid, fk -> teams)
- `lat` (numeric)
- `lng` (numeric)
- `accuracy_m` (numeric)
- `speed_mps` (numeric, nullable)
- `battery_level` (numeric, nullable)
- `recorded_at` (timestamptz)      # cihaz timestamp
- `received_at` (timestamptz default now())
- **index**: (`workspace_id`, `recorded_at desc`), (`member_id`, `recorded_at desc`)
- Retention: məsələn 7-30 gün (cron/edge cleanup)

### 6) `agendas`
- `id` (uuid, pk)
- `workspace_id` (uuid, fk -> workspaces)
- `title` (text)
- `description` (text)
- `starts_at` (timestamptz)
- `ends_at` (timestamptz)
- `location_text` (text)
- `visibility` (enum: `all | teams | leaders_only`)
- `created_by_member_id` (uuid, fk -> workspace_members)
- `updated_by_member_id` (uuid, fk -> workspace_members)
- `created_at`, `updated_at`

### 7) `agenda_targets`
- `id` (uuid, pk)
- `agenda_id` (uuid, fk -> agendas)
- `team_id` (uuid, fk -> teams)
- Team-targeted agenda üçün join table.

### 8) `messages`
- `id` (uuid, pk)
- `workspace_id` (uuid, fk -> workspaces)
- `sender_member_id` (uuid, fk -> workspace_members)
- `channel_type` (enum: `global_announcement | team_channel | direct_tl_member`)
- `team_id` (uuid, nullable)
- `recipient_member_id` (uuid, nullable)
- `body` (text)
- `priority` (enum: `normal | urgent`)
- `created_at`

### 9) `message_receipts`
- `id` (uuid, pk)
- `message_id` (uuid, fk -> messages)
- `member_id` (uuid, fk -> workspace_members)
- `delivered_at` (timestamptz)
- `read_at` (timestamptz, nullable)
- **unique**: (`message_id`, `member_id`)

### 10) `sos_alerts`
- `id` (uuid, pk)
- `workspace_id` (uuid, fk -> workspaces)
- `triggered_by_member_id` (uuid, fk -> workspace_members)
- `team_id` (uuid, nullable)
- `lat` / `lng` / `accuracy_m`
- `status` (enum: `open | acknowledged | resolved | false_alarm`)
- `acknowledged_by_member_id` (uuid, nullable)
- `resolved_by_member_id` (uuid, nullable)
- `triggered_at`, `acknowledged_at`, `resolved_at`

### 11) `workspace_settings`
- `workspace_id` (uuid, pk, fk -> workspaces)
- `sos_enabled` (bool default true)
- `location_interval_sec` (int default 180)
- `safe_zone_geojson` (jsonb, nullable)
- `map_provider` (enum: `mapbox | google`)
- `offline_agenda_days` (int default 3)
- `updated_by_member_id` (uuid)
- `updated_at`

### 12) `device_sessions`
- `id` (uuid, pk)
- `member_id` (uuid, fk -> workspace_members)
- `device_label` (text)
- `platform` (text)
- `push_token` (text)
- `last_seen_at` (timestamptz)
- `is_active` (bool)

---

## RLS / Görünürlük qaydalarının qısa matrisi

- **Admin**: workspace daxilində bütün teams/members/locations/messages/settings görür və idarə edir.
- **Staff**: adminin verdiyi `permissions` daxilində users/agenda/messages; location visibility məhdudlaşdırıla bilər.
- **Team Leader**: yalnız öz `team_id` üzvlərinin location və team channel mesajlarını görür.
- **Member**:
  - yalnız öz location history-sini görür,
  - ümumi xəritə qatını (safe zones, event points) görür,
  - digər üzvlərin canlı koordinatını görmür,
  - TL ilə direct mesajlaşa bilir.
- **SOS rule**:
  - `workspace_settings.sos_enabled = false` olduqda client SOS UI render etmir.
  - Server tərəfdə də policy/function ilə SOS insert bloklanır (defense in depth).

---

## MVP üçün prioritet modul sırası
1. Auth + Workspace creation/join (code/QR)
2. Role assignment + team management
3. Agenda CRUD + offline cache
4. Realtime location ingest + map visibility rules
5. Messaging + announcements
6. SOS toggle + SOS escalation flow
