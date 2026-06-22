"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

// Types
export interface SocialAccount {
  id: string;
  platform: 'facebook' | 'instagram' | 'linkedin' | 'tiktok' | 'twitter' | 'pinterest' | 'youtube';
  name: string;
  handle: string;
  avatar: string;
  connected: boolean;
  followers: number;
}

export interface Post {
  id: string;
  content: string;
  media: string[];
  platforms: string[];
  status: 'draft' | 'scheduled' | 'published';
  scheduledDate?: string; // ISO string
  engagement?: {
    likes: number;
    comments: number;
    shares: number;
    reach: number;
    impressions: number;
  };
  performanceScore?: number; // 0-100
  category?: string;
}

export interface MediaItem {
  id: string;
  name: string;
  type: 'image' | 'video';
  url: string;
  folder: string;
  size: string;
  createdAt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Editor' | 'Viewer';
  status: 'Active' | 'Pending';
  permissions: string[];
}

export interface BillingInfo {
  plan: 'Free' | 'Pro' | 'Business';
  price: string;
  billingCycle: 'monthly' | 'yearly';
  limitReached: boolean;
}

export interface Invoice {
  id: string;
  date: string;
  amount: string;
  status: 'Paid' | 'Pending';
}

export interface NotificationItem {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  message: string;
  time: string;
  read: boolean;
}

interface SocialSyncContextType {
  user: { email: string; name: string } | null;
  login: (email: string, name?: string) => boolean;
  signup: (email: string, name: string) => boolean;
  logout: () => void;
  updateUser: (name: string, email: string) => void;
  connectedAccounts: SocialAccount[];
  toggleAccountConnection: (id: string) => void;
  posts: Post[];
  createPost: (content: string, media: string[], platforms: string[], status: 'draft' | 'scheduled' | 'published', scheduledDate?: string) => Post;
  deletePost: (id: string) => void;
  updatePost: (id: string, updates: Partial<Post>) => void;
  mediaLibrary: MediaItem[];
  uploadMedia: (name: string, type: 'image' | 'video', url: string, folder: string) => void;
  deleteMedia: (id: string) => void;
  teamMembers: TeamMember[];
  inviteTeamMember: (name: string, email: string, role: 'Admin' | 'Editor' | 'Viewer') => void;
  deleteTeamMember: (id: string) => void;
  billing: BillingInfo;
  upgradePlan: (plan: 'Free' | 'Pro' | 'Business', billingCycle: 'monthly' | 'yearly') => void;
  invoices: Invoice[];
  notifications: NotificationItem[];
  addNotification: (type: 'info' | 'success' | 'warning' | 'error', message: string) => void;
  markNotificationAsRead: (id: string) => void;
  clearNotifications: () => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  generateAICaption: (prompt: string, tone: string) => Promise<string>;
  generateAIHashtags: (content: string) => Promise<string[]>;
}

// Initial Mock Data
const initialAccounts: SocialAccount[] = [
  { id: '1', platform: 'facebook', name: 'SocialSync Page', handle: '@socialsync_co', avatar: 'https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?w=150&auto=format&fit=crop&q=60', connected: true, followers: 12450 },
  { id: '2', platform: 'instagram', name: 'SocialSync Business', handle: '@socialsync.io', avatar: 'https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?w=150&auto=format&fit=crop&q=60', connected: true, followers: 8520 },
  { id: '3', platform: 'linkedin', name: 'SocialSync HQ', handle: '/company/socialsync', avatar: 'https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?w=150&auto=format&fit=crop&q=60', connected: true, followers: 4100 },
  { id: '4', platform: 'twitter', name: 'SocialSync App', handle: '@socialsync_app', avatar: 'https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?w=150&auto=format&fit=crop&q=60', connected: false, followers: 0 },
  { id: '5', platform: 'tiktok', name: 'SocialSync Official', handle: '@socialsyncofficial', avatar: 'https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?w=150&auto=format&fit=crop&q=60', connected: false, followers: 0 },
  { id: '6', platform: 'pinterest', name: 'SocialSync Pins', handle: '@socialsync_pins', avatar: 'https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?w=150&auto=format&fit=crop&q=60', connected: false, followers: 0 },
  { id: '7', platform: 'youtube', name: 'SocialSync Channel', handle: 'SocialSync HQ', avatar: 'https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?w=150&auto=format&fit=crop&q=60', connected: false, followers: 0 }
];

// Factory: called once after client mount to avoid SSR/client Date.now() mismatch
const makeInitialPosts = (): Post[] => [
  {
    id: 'post-1',
    content: 'We are thrilled to launch SocialSync today! Customize, preview, and schedule your social media presence in one central dashboard. 🚀',
    media: ['https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=80'],
    platforms: ['facebook', 'instagram', 'linkedin'],
    status: 'published',
    scheduledDate: new Date(Date.now() - 86400000 * 2).toISOString(),
    engagement: { likes: 342, comments: 24, shares: 12, reach: 4500, impressions: 6800 },
    performanceScore: 88,
    category: 'Product Launch'
  },
  {
    id: 'post-2',
    content: 'Unlocking 10x social presence with automated scheduling. Check out our latest blog for key frameworks. Link in bio!',
    media: [],
    platforms: ['instagram', 'linkedin'],
    status: 'published',
    scheduledDate: new Date(Date.now() - 86400000).toISOString(),
    engagement: { likes: 112, comments: 8, shares: 5, reach: 2100, impressions: 3200 },
    performanceScore: 72,
    category: 'Educational'
  },
  {
    id: 'post-3',
    content: 'Weekly Team Highlight: Meet our customer support champions working around the clock to assist you! 🌟❤️',
    media: ['https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=80'],
    platforms: ['facebook', 'linkedin'],
    status: 'scheduled',
    scheduledDate: new Date(Date.now() + 86400000 * 2).toISOString(),
    category: 'Culture'
  },
  {
    id: 'post-4',
    content: '5 Quick social media optimization tips to 10x engagement this quarter. Let us know which one works for you!',
    media: [],
    platforms: ['twitter', 'linkedin'],
    status: 'draft',
    category: 'Tips'
  }
];

const initialMedia: MediaItem[] = [
  { id: 'm-1', name: 'launch_banner.jpg', type: 'image', url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=80', folder: 'Marketing', size: '2.4 MB', createdAt: new Date().toISOString() },
  { id: 'm-2', name: 'team_photo.jpg', type: 'image', url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=80', folder: 'Team', size: '1.8 MB', createdAt: new Date().toISOString() },
  { id: 'm-3', name: 'infographic.png', type: 'image', url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=80', folder: 'Infographics', size: '4.1 MB', createdAt: new Date().toISOString() }
];

const initialTeam: TeamMember[] = [
  { id: 't-1', name: 'Sarah Connor', email: 'sarah@socialsync.io', role: 'Admin', status: 'Active', permissions: ['Publish', 'Schedule', 'Manage Team', 'Billing'] },
  { id: 't-2', name: 'John Doe', email: 'john@socialsync.io', role: 'Editor', status: 'Active', permissions: ['Publish', 'Schedule'] },
  { id: 't-3', name: 'Alice Smith', email: 'alice@socialsync.io', role: 'Viewer', status: 'Pending', permissions: [] }
];

const initialInvoices: Invoice[] = [
  { id: 'INV-001', date: 'Jun 10, 2026', amount: '$49.00', status: 'Paid' },
  { id: 'INV-002', date: 'May 10, 2026', amount: '$49.00', status: 'Paid' }
];

const initialNotifications: NotificationItem[] = [
  { id: 'n-1', type: 'success', message: 'Post "We are thrilled..." published successfully on Facebook & LinkedIn.', time: '2 hours ago', read: false },
  { id: 'n-2', type: 'info', message: 'Instagram Business account synced successfully.', time: '1 day ago', read: true },
  { id: 'n-3', type: 'warning', message: 'Your scheduled post "Weekly Team..." requires verification of Twitter API connection.', time: '2 days ago', read: false }
];

const SocialSyncContext = createContext<SocialSyncContextType | undefined>(undefined);

export const SocialSyncProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState<{ email: string; name: string } | null>(null);
  const [connectedAccounts, setConnectedAccounts] = useState<SocialAccount[]>(initialAccounts);
  // Posts are initialised with an empty array on the server; populated after mount
  const [posts, setPosts] = useState<Post[]>([]);
  const [mediaLibrary, setMediaLibrary] = useState<MediaItem[]>(initialMedia);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(initialTeam);
  const [billing, setBilling] = useState<BillingInfo>({ plan: 'Pro', price: '$49', billingCycle: 'monthly', limitReached: false });
  const [invoices, setInvoices] = useState<Invoice[]>(initialInvoices);
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  // Hydrate from localStorage after client mount (avoids SSR hydration mismatch)
  useEffect(() => {
    setMounted(true);

    const savedUser = localStorage.getItem("ss_user");
    if (savedUser) setUser(JSON.parse(savedUser));

    const savedAccounts = localStorage.getItem("ss_accounts");
    if (savedAccounts) setConnectedAccounts(JSON.parse(savedAccounts));

    const savedPosts = localStorage.getItem("ss_posts");
    setPosts(savedPosts ? JSON.parse(savedPosts) : makeInitialPosts());

    const savedMedia = localStorage.getItem("ss_media");
    if (savedMedia) setMediaLibrary(JSON.parse(savedMedia));

    const savedTeam = localStorage.getItem("ss_team");
    if (savedTeam) setTeamMembers(JSON.parse(savedTeam));

    const savedBilling = localStorage.getItem("ss_billing");
    if (savedBilling) setBilling(JSON.parse(savedBilling));

    const savedNotifications = localStorage.getItem("ss_notifications");
    if (savedNotifications) setNotifications(JSON.parse(savedNotifications));

    const savedTheme = localStorage.getItem("ss_theme") as 'light' | 'dark';
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
    }
  }, []);

  // Suppress rendering until client is mounted to prevent hydration errors
  if (!mounted) return null;

  // Save updates helper
  const saveToLocal = (key: string, data: any) => {
    if (typeof window !== "undefined") {
      localStorage.setItem(key, JSON.stringify(data));
    }
  };

  const login = (email: string, name?: string) => {
    const defaultName = name || email.split("@")[0].charAt(0).toUpperCase() + email.split("@")[0].slice(1);
    const loggedInUser = { email, name: defaultName };
    setUser(loggedInUser);
    saveToLocal("ss_user", loggedInUser);
    addNotification("success", `Welcome back, ${loggedInUser.name}!`);
    return true;
  };

  const signup = (email: string, name: string) => {
    const newUser = { email, name };
    setUser(newUser);
    saveToLocal("ss_user", newUser);
    addNotification("success", `Account created successfully. Welcome, ${name}!`);
    return true;
  };

  const logout = () => {
    setUser(null);
    if (typeof window !== "undefined") {
      localStorage.removeItem("ss_user");
    }
  };

  const updateUser = (name: string, email: string) => {
    const updatedUser = { name, email };
    setUser(updatedUser);
    saveToLocal("ss_user", updatedUser);
    addNotification("success", "Profile settings updated successfully.");
  };

  const toggleAccountConnection = (id: string) => {
    const updated = connectedAccounts.map(acc => {
      if (acc.id === id) {
        const isConnecting = !acc.connected;
        addNotification(
          isConnecting ? "success" : "info",
          isConnecting 
            ? `Connected ${acc.platform.toUpperCase()} profile ${acc.handle}`
            : `Disconnected ${acc.platform.toUpperCase()} profile ${acc.handle}`
        );
        return {
          ...acc,
          connected: isConnecting,
          followers: isConnecting ? Math.floor(Math.random() * 20000) + 1000 : 0
        };
      }
      return acc;
    });
    setConnectedAccounts(updated);
    saveToLocal("ss_accounts", updated);
  };

  const createPost = (content: string, media: string[], platforms: string[], status: 'draft' | 'scheduled' | 'published', scheduledDate?: string) => {
    const newPost: Post = {
      id: `post-${Date.now()}`,
      content,
      media,
      platforms,
      status,
      scheduledDate,
      category: content.toLowerCase().includes('tip') ? 'Tips' : 'Marketing',
      ...(status === 'published' ? {
        engagement: {
          likes: Math.floor(Math.random() * 150),
          comments: Math.floor(Math.random() * 30),
          shares: Math.floor(Math.random() * 10),
          reach: Math.floor(Math.random() * 1500) + 200,
          impressions: Math.floor(Math.random() * 3000) + 500
        },
        performanceScore: Math.floor(Math.random() * 40) + 60
      } : {})
    };

    const updated = [newPost, ...posts];
    setPosts(updated);
    saveToLocal("ss_posts", updated);

    addNotification(
      status === 'published' ? 'success' : status === 'scheduled' ? 'info' : 'success',
      status === 'published'
        ? `Post published successfully across ${platforms.length} platforms.`
        : status === 'scheduled'
        ? `Post scheduled for ${new Date(scheduledDate || '').toLocaleString()}`
        : 'Post draft saved.'
    );

    return newPost;
  };

  const deletePost = (id: string) => {
    const updated = posts.filter(post => post.id !== id);
    setPosts(updated);
    saveToLocal("ss_posts", updated);
    addNotification('info', 'Post removed.');
  };

  const updatePost = (id: string, updates: Partial<Post>) => {
    const updated = posts.map(post => {
      if (post.id === id) {
        // Log changes
        if (updates.status === 'published') {
          addNotification('success', 'Post published successfully!');
        } else if (updates.status === 'scheduled') {
          addNotification('info', `Post updated & rescheduled for ${new Date(updates.scheduledDate || '').toLocaleString()}`);
        }
        return { ...post, ...updates };
      }
      return post;
    });
    setPosts(updated);
    saveToLocal("ss_posts", updated);
  };

  const uploadMedia = (name: string, type: 'image' | 'video', url: string, folder: string) => {
    const newItem: MediaItem = {
      id: `m-${Date.now()}`,
      name,
      type,
      url,
      folder,
      size: `${(Math.random() * 3 + 1).toFixed(1)} MB`,
      createdAt: new Date().toISOString()
    };
    const updated = [newItem, ...mediaLibrary];
    setMediaLibrary(updated);
    saveToLocal("ss_media", updated);
    addNotification('success', `Media file "${name}" uploaded successfully.`);
  };

  const deleteMedia = (id: string) => {
    const item = mediaLibrary.find(m => m.id === id);
    const updated = mediaLibrary.filter(m => m.id !== id);
    setMediaLibrary(updated);
    saveToLocal("ss_media", updated);
    if (item) addNotification('info', `Media file "${item.name}" deleted.`);
  };

  const inviteTeamMember = (name: string, email: string, role: 'Admin' | 'Editor' | 'Viewer') => {
    const newMember: TeamMember = {
      id: `t-${Date.now()}`,
      name,
      email,
      role,
      status: 'Pending',
      permissions: role === 'Admin' 
        ? ['Publish', 'Schedule', 'Manage Team', 'Billing'] 
        : role === 'Editor'
        ? ['Publish', 'Schedule']
        : []
    };
    const updated = [...teamMembers, newMember];
    setTeamMembers(updated);
    saveToLocal("ss_team", updated);
    addNotification('success', `Team invitation sent to ${email}.`);
  };

  const deleteTeamMember = (id: string) => {
    const member = teamMembers.find(t => t.id === id);
    const updated = teamMembers.filter(t => t.id !== id);
    setTeamMembers(updated);
    saveToLocal("ss_team", updated);
    if (member) addNotification('info', `Team member ${member.name} removed.`);
  };

  const upgradePlan = (plan: 'Free' | 'Pro' | 'Business', billingCycle: 'monthly' | 'yearly') => {
    const price = plan === 'Free' ? '$0' : plan === 'Pro' ? (billingCycle === 'yearly' ? '$39' : '$49') : (billingCycle === 'yearly' ? '$79' : '$99');
    const updatedBilling: BillingInfo = { plan, price, billingCycle, limitReached: false };
    setBilling(updatedBilling);
    saveToLocal("ss_billing", updatedBilling);

    const newInvoice: Invoice = {
      id: `INV-${Math.floor(Math.random() * 900) + 100}`,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      amount: price,
      status: plan === 'Free' ? 'Paid' : 'Paid'
    };
    const updatedInvoices = [newInvoice, ...invoices];
    setInvoices(updatedInvoices);

    addNotification('success', `Subscribed to ${plan} Plan successfully.`);
  };

  const addNotification = (type: 'info' | 'success' | 'warning' | 'error', message: string) => {
    const newNotif: NotificationItem = {
      id: `n-${Date.now()}`,
      type,
      message,
      time: 'Just now',
      read: false
    };
    setNotifications(prev => {
      const updated = [newNotif, ...prev];
      saveToLocal("ss_notifications", updated);
      return updated;
    });
  };

  const markNotificationAsRead = (id: string) => {
    const updated = notifications.map(n => n.id === id ? { ...n, read: true } : n);
    setNotifications(updated);
    saveToLocal("ss_notifications", updated);
  };

  const clearNotifications = () => {
    const updated = notifications.map(n => ({ ...n, read: true }));
    setNotifications(updated);
    saveToLocal("ss_notifications", updated);
  };

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    if (typeof window !== "undefined") {
      localStorage.setItem("ss_theme", newTheme);
      document.documentElement.classList.toggle("dark", newTheme === "dark");
    }
  };

  // AI tools mocks
  const generateAICaption = async (prompt: string, tone: string): Promise<string> => {
    await new Promise(resolve => setTimeout(resolve, 1200)); // simulation delay
    
    const lowercasePrompt = prompt.toLowerCase();
    
    let baseResponse = "";
    if (lowercasePrompt.includes("launch") || lowercasePrompt.includes("new")) {
      baseResponse = "Introducing the brand new version of our platform! We are officially live and can't wait for you to experience a new level of automated efficiency. 🚀✨";
    } else if (lowercasePrompt.includes("tip") || lowercasePrompt.includes("guide")) {
      baseResponse = "Struggling to maximize engagement? Here are our top 3 quick strategies to grow your social audience without spending a dime. Link in bio! 📚📈";
    } else if (lowercasePrompt.includes("promo") || lowercasePrompt.includes("sale") || lowercasePrompt.includes("off")) {
      baseResponse = "For a limited time, upgrade your social workspace and save up to 30% on our annual plans. Elevate your brand today! 💸💼";
    } else {
      baseResponse = `Here's a quick look into what we are building. The future of social media automation is here, and it's simpler than ever. Join us! 🌟`;
    }

    if (tone === "Professional") {
      return `${baseResponse} Optimize your digital pipeline with SocialSync. Deployed today.`;
    } else if (tone === "Casual") {
      return `Hey guys! 😊 ${baseResponse} Let us know what you think in the comments! 👇`;
    } else if (tone === "Witty/Funny") {
      return `${baseResponse} Work smarter, not harder. Or just let our app do the writing while you drink coffee. ☕🤫`;
    } else if (tone === "Persuasive") {
      return `Stop wasting hours scheduling posts. ${baseResponse} Thousands of brands trust SocialSync—start now!`;
    }

    return baseResponse;
  };

  const generateAIHashtags = async (content: string): Promise<string[]> => {
    await new Promise(resolve => setTimeout(resolve, 800)); // simulation delay
    const tags = ["SocialSync", "SaaS", "SocialMediaManager", "MarketingTech", "GrowthHacking", "Productivity", "DigitalBranding", "Creators"];
    
    // Pick 4-5 random tags based on content
    return tags.sort(() => 0.5 - Math.random()).slice(0, 5).map(tag => `#${tag}`);
  };

  return (
    <SocialSyncContext.Provider
      value={{
        user,
        login,
        signup,
        logout,
        updateUser,
        connectedAccounts,
        toggleAccountConnection,
        posts,
        createPost,
        deletePost,
        updatePost,
        mediaLibrary,
        uploadMedia,
        deleteMedia,
        teamMembers,
        inviteTeamMember,
        deleteTeamMember,
        billing,
        upgradePlan,
        invoices,
        notifications,
        addNotification,
        markNotificationAsRead,
        clearNotifications,
        theme,
        toggleTheme,
        generateAICaption,
        generateAIHashtags
      }}
    >
      {children}
    </SocialSyncContext.Provider>
  );
};

export const useSocialSync = () => {
  const context = useContext(SocialSyncContext);
  if (context === undefined) {
    throw new Error("useSocialSync must be used within a SocialSyncProvider");
  }
  return context;
};
