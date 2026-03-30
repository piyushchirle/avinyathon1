import { useState, useEffect } from 'react';
import { collection, onSnapshot, query, addDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { COLLECTIONS } from '@/lib/seedData';
import { Payment } from '@/data/sampleData';
import toast from 'react-hot-toast';

export function useFinance() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const q = query(collection(db, COLLECTIONS.PAYMENTS));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Payment[];
      
      setPayments(data);
      setLoading(false);
    }, (err) => {
      console.error("Error fetching payments:", err);
      setError(err.message);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const addPayment = async (newPayment: Omit<Payment, 'id'>) => {
    try {
      await addDoc(collection(db, COLLECTIONS.PAYMENTS), newPayment);
      toast.success('Worker payment recorded successfully');
      return true;
    } catch (err: any) {
      toast.error(err.message || 'Failed to record payment');
      return false;
    }
  };

  return { payments, loading, error, addPayment };
}
