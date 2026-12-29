import {useEffect} from 'react';

export default function App() {
  useEffect(() => {
    window.location.replace('./home.html');
  }, []);

  return (
    <main className="flex h-screen w-screen flex-col items-center justify-center bg-[#090c15] text-[#f8fafc]">
      <p className="text-sm text-[#a8b5cb]">
        Redirecting to{' '}
        <a href="./home.html" className="text-[#00d2ff] underline">
          Ugesh Ragavan — Portfolio Hub
        </a>
        …
      </p>
    </main>
  );
}
