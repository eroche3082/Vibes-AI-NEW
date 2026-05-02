import { useState, useEffect } from 'react';
import { signInWithGoogle, signOutUser, getCurrentUser, onAuthChange } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';
import { User } from 'firebase/auth';

export function useAuth() {
  const [user, setUser] = useState<User | null>(getCurrentUser());
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  // Use Firebase auth observer instead of polling
  useEffect(() => {
    const unsubscribe = onAuthChange((firebaseUser: User | null) => {
      setUser(firebaseUser);
      setLoading(false);
    });
    
    // Clean up observer on unmount
    return () => unsubscribe();
  }, []);

  const login = async () => {
    try {
      setLoading(true);
      await signInWithGoogle();
      
      // signInWithRedirect doesn't return user directly
      // User will be set via the auth state listener
      toast({
        title: "Redirecting to sign in...",
        description: "You'll be returned after authentication.",
      });
      
      return null;
    } catch (error) {
      toast({
        title: "Error signing in",
        description: "Please try again later.",
        variant: "destructive",
      });
      console.error(error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      setLoading(true);
      await signOutUser();
      setUser(null);
      
      toast({
        title: "Signed out",
        description: "You have been signed out successfully.",
      });
    } catch (error) {
      toast({
        title: "Error signing out",
        description: "Please try again later.",
        variant: "destructive",
      });
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return {
    user,
    loading,
    login,
    logout,
    isAuthenticated: !!user,
  };
}