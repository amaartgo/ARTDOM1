import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {analyticsPromise, testFirestoreConnection} from './firebase';
import './index.css';

void analyticsPromise;
void testFirestoreConnection();

createRoot(document.getElementById('root')!).render(<App />);
