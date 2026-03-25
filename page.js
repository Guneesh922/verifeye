import Upload from './components/Upload';
import History from './components/History';
import Analytics from './components/Analytics';

export default function Home() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <Upload />
      <hr />
      <Analytics />
      <hr />
      <History />
    </div>
  );
}