import AppLayout from '@/components/layout/app-layout';
import { FileSystemProvider } from '@/contexts/FileSystemContext';

export default function Home() {
  return (
    <FileSystemProvider>
      <AppLayout />
    </FileSystemProvider>
  );
}
