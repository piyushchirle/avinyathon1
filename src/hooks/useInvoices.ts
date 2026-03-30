import { useState, useEffect } from 'react';
import { collection, onSnapshot, query, addDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { COLLECTIONS } from '@/lib/seedData';
import { Invoice } from '@/data/sampleData';
import toast from 'react-hot-toast';

export function useInvoices() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const q = query(collection(db, COLLECTIONS.INVOICES));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Invoice[];
      
      setInvoices(data);
      setLoading(false);
    }, (err) => {
      console.error("Error fetching invoices:", err);
      setError(err.message);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const addInvoice = async (newInvoice: Omit<Invoice, 'id'>) => {
    try {
      await addDoc(collection(db, COLLECTIONS.INVOICES), newInvoice);
      toast.success('Invoice recorded successfully');
      return true;
    } catch (err: any) {
      toast.error(err.message || 'Failed to record invoice');
      return false;
    }
  };

  return { invoices, loading, error, addInvoice };
}
