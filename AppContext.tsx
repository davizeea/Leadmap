import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Lead, LeadStatus, User, MessageTemplate } from '../types';
import { mockLeads, mockUser, mockTemplates } from '../data/mockLeads';
import { searchBrazilianCompanies } from '../utils/cnpjSearch';

interface AppContextType {
  // Auth
  user: User | null;
  isAuthenticated: boolean;
  currentPage: string;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  setCurrentPage: (page: string) => void;

  // Leads
  leads: Lead[];
  searchResults: Lead[];
  isSearching: boolean;
  searchLeads: (niche: string, city: string, radius: number, filters: any) => Promise<void>;
  updateLeadStatus: (id: string, status: LeadStatus) => void;
  toggleFavorite: (id: string) => void;
  addNote: (id: string, note: string) => void;
  markContacted: (id: string) => void;

  // Templates
  templates: MessageTemplate[];
  addTemplate: (template: Omit<MessageTemplate, 'id' | 'createdAt' | 'usageCount'>) => void;
  updateTemplate: (id: string, content: string) => void;
  deleteTemplate: (id: string) => void;

  // Hunt mode
  huntModeActive: boolean;
  huntIndex: number;
  setHuntModeActive: (active: boolean) => void;
  nextHuntLead: () => void;

  // UI
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  selectedLead: Lead | null;
  setSelectedLead: (lead: Lead | null) => void;
  toast: (message: string, type?: 'success' | 'error' | 'info') => void;
  toastMessage: { message: string; type: string } | null;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentPage, setCurrentPage] = useState('landing');
  const [leads, setLeads] = useState<Lead[]>(mockLeads);
  const [searchResults, setSearchResults] = useState<Lead[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [templates, setTemplates] = useState<MessageTemplate[]>(mockTemplates);
  const [huntModeActive, setHuntModeActive] = useState(false);
  const [huntIndex, setHuntIndex] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [toastMessage, setToastMessage] = useState<{ message: string; type: string } | null>(null);

  const toast = useCallback((message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToastMessage({ message, type });
    setTimeout(() => setToastMessage(null), 3000);
  }, []);

  const login = useCallback(async (email: string, _password: string): Promise<boolean> => {
    await new Promise(r => setTimeout(r, 1000));
    setUser({ ...mockUser, email });
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
    return true;
  }, []);

  const register = useCallback(async (name: string, email: string, _password: string): Promise<boolean> => {
    await new Promise(r => setTimeout(r, 1200));
    setUser({ ...mockUser, name, email, trialDaysLeft: 5 });
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setIsAuthenticated(false);
    setCurrentPage('landing');
  }, []);

  const searchLeads = useCallback(async (niche: string, city: string, _radius: number, _filters: any) => {
    setIsSearching(true);
    setSearchResults([]);

    try {
      const params = new URLSearchParams({ niche: niche.trim(), city: city.trim() });
      const res = await fetch(`/.netlify/functions/search-companies?${params}`);
      const data = await res.json();

      if (!res.ok) throw new Error(data.error ?? 'Erro na busca');

      const results: Lead[] = data.leads ?? [];
      setSearchResults(results);
      setLeads(prev => {
        const existingIds = new Set(prev.map(l => l.id));
        const newLeads = results.filter(r => !existingIds.has(r.id));
        return [...newLeads, ...prev];
      });

      if (results.length === 0) toast('Nenhuma empresa encontrada. Tente outro nicho ou cidade.', 'info');
    } catch (err: any) {
      console.error('[searchLeads]', err);
      toast(`Erro na busca: ${err.message}`, 'error');
    } finally {
      setIsSearching(false);
    }
  }, [toast]);

  const updateLeadStatus = useCallback((id: string, status: LeadStatus) => {
    setLeads(prev => prev.map(l => l.id === id ? { ...l, status } : l));
    setSearchResults(prev => prev.map(l => l.id === id ? { ...l, status } : l));
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setLeads(prev => prev.map(l => l.id === id ? { ...l, isFavorite: !l.isFavorite } : l));
    setSearchResults(prev => prev.map(l => l.id === id ? { ...l, isFavorite: !l.isFavorite } : l));
    toast('Favorito atualizado!');
  }, [toast]);

  const addNote = useCallback((id: string, note: string) => {
    setLeads(prev => prev.map(l => l.id === id ? { ...l, notes: note } : l));
    toast('Observação salva!');
  }, [toast]);

  const markContacted = useCallback((id: string) => {
    setLeads(prev => prev.map(l => l.id === id
      ? { ...l, status: 'sent', contactedAt: new Date().toISOString() }
      : l
    ));
    toast('Lead marcado como contatado!');
  }, [toast]);

  const nextHuntLead = useCallback(() => {
    const hotLeads = leads.filter(l => l.score === 'hot' && l.status === 'new');
    setHuntIndex(prev => (prev + 1) % Math.max(hotLeads.length, 1));
  }, [leads]);

  const addTemplate = useCallback((template: Omit<MessageTemplate, 'id' | 'createdAt' | 'usageCount'>) => {
    const newTemplate: MessageTemplate = {
      ...template,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      usageCount: 0,
    };
    setTemplates(prev => [...prev, newTemplate]);
    toast('Template criado!');
  }, [toast]);

  const updateTemplate = useCallback((id: string, content: string) => {
    setTemplates(prev => prev.map(t => t.id === id ? { ...t, content } : t));
    toast('Template atualizado!');
  }, [toast]);

  const deleteTemplate = useCallback((id: string) => {
    setTemplates(prev => prev.filter(t => t.id !== id));
    toast('Template removido!');
  }, [toast]);

  return (
    <AppContext.Provider value={{
      user, isAuthenticated, currentPage, login, register, logout, setCurrentPage,
      leads, searchResults, isSearching, searchLeads,
      updateLeadStatus, toggleFavorite, addNote, markContacted,
      templates, addTemplate, updateTemplate, deleteTemplate,
      huntModeActive, huntIndex, setHuntModeActive, nextHuntLead,
      sidebarOpen, setSidebarOpen, selectedLead, setSelectedLead,
      toast, toastMessage,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
