'use client';

import { useState, useEffect } from 'react';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';

export function useAdminRole(): boolean {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const [isAdmin, setIsAdmin] = useState(false);

  const adminRoleRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'roles_admin', user.uid);
  }, [user, firestore]);

  const { data: adminDoc, isLoading: isRoleLoading } = useDoc(adminRoleRef);

  useEffect(() => {
    if (!isUserLoading && !isRoleLoading) {
      setIsAdmin(!!adminDoc);
    }
  }, [isUserLoading, isRoleLoading, adminDoc]);

  return isAdmin;
}
