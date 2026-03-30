import { collection, getDocs, setDoc, doc } from 'firebase/firestore';
import { db } from './firebase';
import { materials, sites, payments, invoices, alerts } from '@/data/sampleData';

// Setup collection names
export const COLLECTIONS = {
  MATERIALS: 'materials',
  SITES: 'sites',
  PAYMENTS: 'payments',
  INVOICES: 'invoices',
  ALERTS: 'alerts'
};

export async function seedDatabaseIfEmpty() {
  try {
    const materialsSnap = await getDocs(collection(db, COLLECTIONS.MATERIALS));
    if (materialsSnap.empty) {
      console.log('Seeding materials...');
      for (const m of materials) await setDoc(doc(db, COLLECTIONS.MATERIALS, m.id), m);
      console.log('Seeding sites...');
      for (const s of sites) await setDoc(doc(db, COLLECTIONS.SITES, s.id), s);
      console.log('Seeding payments...');
      for (const p of payments) await setDoc(doc(db, COLLECTIONS.PAYMENTS, p.id), p);
      console.log('Seeding invoices...');
      for (const inv of invoices) await setDoc(doc(db, COLLECTIONS.INVOICES, inv.id), inv);
      console.log('Seeding alerts...');
      for (const a of alerts) await setDoc(doc(db, COLLECTIONS.ALERTS, a.id), a);
      console.log('Database seeded successfully!');
    }
  } catch (error) {
    console.error('Error seeding database:', error);
  }
}
