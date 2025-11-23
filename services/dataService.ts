
import { Project, Mentor, SiteSettings } from '../types';
import { INITIAL_PROJECTS, INITIAL_MENTORS, INITIAL_SITE_SETTINGS } from '../constants';
import { db, isFirebaseConfigured } from '../firebaseConfig';
import { 
  collection, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  orderBy,
  setDoc,
  getDoc
} from 'firebase/firestore';

// Local Storage Keys
const LOCAL_KEYS = {
  PROJECTS: 'akusteam_projects',
  MENTORS: 'akusteam_mentors',
  SETTINGS: 'akusteam_settings'
};

// Helper to get from local storage or return default
const getLocal = <T>(key: string, fallback: T): T => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
};

// Helper to save to local storage
const setLocal = (key: string, data: any) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error("Local storage error", e);
  }
};

// Collection References
const projectsCollection = collection(db, 'projects');
const mentorsCollection = collection(db, 'mentors');
const settingsDocRef = doc(db, 'settings', 'global_config');

// --- Projects ---

export const getProjects = async (): Promise<Project[]> => {
  // CIRCUIT BREAKER: If config is invalid, skip Firestore entirely
  if (!isFirebaseConfigured) {
    console.log("Firebase not configured (Placeholders detected). Using Local Storage.");
    return getLocal(LOCAL_KEYS.PROJECTS, INITIAL_PROJECTS);
  }

  try {
    const q = query(projectsCollection, orderBy('id'));
    // Fail fast (2s) if connection hangs due to config issues
    const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error("Timeout")), 2000));
    const snapshot = await Promise.race([getDocs(q), timeout]) as any;
    
    if (snapshot.empty) {
      console.log("Database empty, seeding projects...");
      const seedPromises = INITIAL_PROJECTS.map(p => {
        return setDoc(doc(db, 'projects', p.id.toString()), p);
      });
      // We don't await seed for UI speed, just let it happen in bg if connected
      Promise.all(seedPromises).catch(e => console.warn("Seeding failed", e));
      return INITIAL_PROJECTS;
    }

    const projects = snapshot.docs.map((doc: any) => doc.data() as Project);
    // Sync to local for backup
    setLocal(LOCAL_KEYS.PROJECTS, projects);
    return projects;
  } catch (e) {
    console.warn("Firestore unavailable/offline, using local data.");
    return getLocal(LOCAL_KEYS.PROJECTS, INITIAL_PROJECTS);
  }
};

export const addProject = async (projectData: Omit<Project, 'id'>): Promise<Project | null> => {
  const currentProjects = await getProjects();
  const newId = currentProjects.length > 0 ? Math.max(...currentProjects.map(p => p.id)) + 1 : 1;
  const newProject: Project = { ...projectData, id: newId };
  
  // Fallback: Update local storage immediately
  const updated = [...currentProjects, newProject];
  setLocal(LOCAL_KEYS.PROJECTS, updated);

  if (isFirebaseConfigured) {
    try {
      await setDoc(doc(db, 'projects', newId.toString()), newProject);
    } catch (e) {
      console.warn("Firestore write failed, saved locally.");
    }
  }
  
  return newProject;
};

export const updateProject = async (updatedProject: Project): Promise<void> => {
  // Always update local first for immediate feedback/fallback
  const current = await getProjects();
  const updated = current.map(p => p.id === updatedProject.id ? updatedProject : p);
  setLocal(LOCAL_KEYS.PROJECTS, updated);

  if (isFirebaseConfigured) {
    try {
      const projectRef = doc(db, 'projects', updatedProject.id.toString());
      await updateDoc(projectRef, { ...updatedProject });
    } catch (e) {
      console.warn("Firestore update failed, updated locally.");
    }
  }
};

export const deleteProject = async (id: number): Promise<void> => {
  // Always update local first
  const current = await getProjects();
  const updated = current.filter(p => p.id !== id);
  setLocal(LOCAL_KEYS.PROJECTS, updated);

  if (isFirebaseConfigured) {
    try {
      const projectRef = doc(db, 'projects', id.toString());
      await deleteDoc(projectRef);
    } catch (e) {
      console.warn("Firestore delete failed, updated locally.");
    }
  }
};

export const deleteAllProjects = async (): Promise<void> => {
  setLocal(LOCAL_KEYS.PROJECTS, []);

  if (isFirebaseConfigured) {
    try {
      const snapshot = await getDocs(projectsCollection);
      const deletePromises = snapshot.docs.map(d => deleteDoc(d.ref));
      await Promise.all(deletePromises);
    } catch (e) {
      console.warn("Firestore delete all failed.");
    }
  }
};

// --- Mentors ---

export const getMentors = async (): Promise<Mentor[]> => {
  if (!isFirebaseConfigured) {
    return getLocal(LOCAL_KEYS.MENTORS, INITIAL_MENTORS);
  }

  try {
    const q = query(mentorsCollection, orderBy('id'));
    const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error("Timeout")), 2000));
    const snapshot = await Promise.race([getDocs(q), timeout]) as any;
    
    if (snapshot.empty) {
      console.log("Database empty, seeding mentors...");
      const seedPromises = INITIAL_MENTORS.map(m => {
        return setDoc(doc(db, 'mentors', m.id.toString()), m);
      });
      Promise.all(seedPromises).catch(e => console.warn("Seeding failed", e));
      return INITIAL_MENTORS;
    }

    const mentors = snapshot.docs.map((doc: any) => doc.data() as Mentor);
    setLocal(LOCAL_KEYS.MENTORS, mentors);
    return mentors;
  } catch (e) {
    console.warn("Firestore unavailable/offline, using local data.");
    return getLocal(LOCAL_KEYS.MENTORS, INITIAL_MENTORS);
  }
};

export const addMentor = async (mentorData: Omit<Mentor, 'id'>): Promise<Mentor | null> => {
  const currentMentors = await getMentors();
  const newId = currentMentors.length > 0 ? Math.max(...currentMentors.map(m => m.id)) + 1 : 1;
  const newMentor: Mentor = { ...mentorData, id: newId };
  
  const updated = [...currentMentors, newMentor];
  setLocal(LOCAL_KEYS.MENTORS, updated);

  if (isFirebaseConfigured) {
    try {
      await setDoc(doc(db, 'mentors', newId.toString()), newMentor);
    } catch (e) {
      console.warn("Firestore write failed, saved locally.");
    }
  }
  
  return newMentor;
};

export const updateMentor = async (updatedMentor: Mentor): Promise<void> => {
  const current = await getMentors();
  const updated = current.map(m => m.id === updatedMentor.id ? updatedMentor : m);
  setLocal(LOCAL_KEYS.MENTORS, updated);

  if (isFirebaseConfigured) {
    try {
      const mentorRef = doc(db, 'mentors', updatedMentor.id.toString());
      await updateDoc(mentorRef, { ...updatedMentor });
    } catch (e) {
      console.warn("Firestore update failed, updated locally.");
    }
  }
};

export const deleteMentor = async (id: number): Promise<void> => {
  const current = await getMentors();
  const updated = current.filter(m => m.id !== id);
  setLocal(LOCAL_KEYS.MENTORS, updated);

  if (isFirebaseConfigured) {
    try {
      const mentorRef = doc(db, 'mentors', id.toString());
      await deleteDoc(mentorRef);
    } catch (e) {
      console.warn("Firestore delete failed, updated locally.");
    }
  }
};

export const deleteAllMentors = async (): Promise<void> => {
  setLocal(LOCAL_KEYS.MENTORS, []);
  
  if (isFirebaseConfigured) {
    try {
      const snapshot = await getDocs(mentorsCollection);
      const deletePromises = snapshot.docs.map(d => deleteDoc(d.ref));
      await Promise.all(deletePromises);
    } catch (e) {
      console.warn("Firestore delete all failed.");
    }
  }
};

// --- Site Settings ---

export const getSiteSettings = async (): Promise<SiteSettings> => {
  if (!isFirebaseConfigured) {
    return getLocal(LOCAL_KEYS.SETTINGS, INITIAL_SITE_SETTINGS);
  }

  try {
    const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error("Timeout")), 2000));
    const docSnap: any = await Promise.race([getDoc(settingsDocRef), timeout]);
    
    if (docSnap.exists()) {
      const settings = docSnap.data() as SiteSettings;
      setLocal(LOCAL_KEYS.SETTINGS, settings);
      return settings;
    } else {
      console.log("Settings not found, initializing...");
      setDoc(settingsDocRef, INITIAL_SITE_SETTINGS).catch(() => {});
      return INITIAL_SITE_SETTINGS;
    }
  } catch (e) {
    console.warn("Firestore unavailable/offline, using local settings.");
    return getLocal(LOCAL_KEYS.SETTINGS, INITIAL_SITE_SETTINGS);
  }
};

export const saveSiteSettings = async (settings: SiteSettings): Promise<void> => {
  setLocal(LOCAL_KEYS.SETTINGS, settings);

  if (isFirebaseConfigured) {
    try {
      await setDoc(settingsDocRef, settings);
    } catch (e) {
      console.warn("Firestore save failed, saved locally.");
    }
  }
};

// Export Helper
export const exportDatabase = async (): Promise<string> => {
  const projects = await getProjects();
  const mentors = await getMentors();
  const settings = await getSiteSettings();
  
  return JSON.stringify({
    projects,
    mentors,
    settings
  }, null, 2);
};
