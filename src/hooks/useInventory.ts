import { useState, useEffect } from 'react';
import { collection, onSnapshot, query, orderBy, addDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { COLLECTIONS } from '@/lib/seedData';
import { Material } from '@/data/sampleData';
import toast from 'react-hot-toast';

export function useInventory() {
  const [materials, setMaterials] = useState<Material[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const q = query(
      collection(db, COLLECTIONS.MATERIALS),
      // orderBy('name', 'asc') // Excluded to avoid needing an index initially
    );
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Material[];
      
      setMaterials(data);
      setLoading(false);
    }, (err) => {
      console.error("Error fetching inventory:", err);
      setError(err.message);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const addMaterial = async (newMaterial: Omit<Material, 'id'>) => {
    try {
      await addDoc(collection(db, COLLECTIONS.MATERIALS), newMaterial);
      toast.success('Material added successfully');
      return true;
    } catch (err: any) {
      toast.error(err.message || 'Failed to add material');
      return false;
    }
  };

  return { materials, loading, error, addMaterial };
}
