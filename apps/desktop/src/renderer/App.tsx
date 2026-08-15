import React from 'react';
import { Activity, ShieldCheck, Database, Stethoscope } from 'lucide-react';

export function App() {
  return (
    <div className='flex h-screen w-screen flex-col bg-background p-6'>
      {/* Top Header / Status Bar */}
      <header className='flex items-center justify-between border-b border-border pb-4'>
        <div className='flex items-center gap-3'>
          <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary'>
            <Stethoscope className='h-6 w-6' />
          </div>
          <div>
            <h1 className='text-xl font-bold tracking-tight text-foreground'>
              ClinicOS
            </h1>
            <p className='text-xs text-muted-foreground'>
              نظام إدارة العيادات الطبية المتكامل
            </p>
          </div>
        </div>

        <div className='flex items-center gap-2'>
          <span className='flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400'>
            <span className='h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse' />
            Offline Engine Active
          </span>
        </div>
      </header>

      {/* Main Grid Preview */}
      <main className='mt-8 grid flex-1 grid-cols-3 gap-6'>
        <div className='flex flex-col justify-between rounded-xl border border-border bg-card p-6 shadow-sm'>
          <div>
            <Database className='h-8 w-8 text-primary mb-4' />
            <h3 className='text-lg font-semibold text-foreground'>
              SQLite Storage
            </h3>
            <p className='mt-2 text-sm text-muted-foreground'>
              قاعدة بيانات محلية سريعة مع تفعيل WAL Mode لحفظ السجلات الطبية.
            </p>
          </div>
          <div className='text-xs font-mono text-emerald-400'>
            Status: Ready
          </div>
        </div>

        <div className='flex flex-col justify-between rounded-xl border border-border bg-card p-6 shadow-sm'>
          <div>
            <Activity className='h-8 w-8 text-primary mb-4' />
            <h3 className='text-lg font-semibold text-foreground'>
              Real-time Sockets
            </h3>
            <p className='mt-2 text-sm text-muted-foreground'>
              مزامنة طابور الكشف لحظياً بين شاشة الطبيب والاستقبال عبر LAN.
            </p>
          </div>
          <div className='text-xs font-mono text-emerald-400'>
            Status: Configured
          </div>
        </div>

        <div className='flex flex-col justify-between rounded-xl border border-border bg-card p-6 shadow-sm'>
          <div>
            <ShieldCheck className='h-8 w-8 text-primary mb-4' />
            <h3 className='text-lg font-semibold text-foreground'>
              RBAC & Permissions
            </h3>
            <p className='mt-2 text-sm text-muted-foreground'>
              صلاحيات دقيقة للأطباء والمساعدين مع سجل تدقيق غير قابل للتعديل.
            </p>
          </div>
          <div className='text-xs font-mono text-emerald-400'>
            Status: Defined
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
