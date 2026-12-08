'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { CopyButton, ShareButton, ThemeSwitcher } from '@/components/common';
import { DataTable, Pagination, StatusBadge, type DataColumn } from '@/components/data-display';
import { ConfirmDialog, DeleteDialog, ErrorState, Loader } from '@/components/feedback';
import {
  Checkbox,
  DatePicker,
  MultiSelect,
  PasswordInput,
  RadioGroup,
  SearchInput,
  Select,
  SubmitButton,
  TextArea,
  TextInput,
} from '@/components/forms';
import { Breadcrumb, Container, PageHeader, Section } from '@/components/layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { routes } from '@/config/routes';

interface SampleRow {
  id: string;
  name: string;
  status: 'active' | 'pending' | 'archived';
}

const SAMPLE_DATA: SampleRow[] = [
  { id: '1', name: 'Core API Gateway', status: 'active' },
  { id: '2', name: 'Auth Session Module', status: 'pending' },
  { id: '3', name: 'Legacy Adapter', status: 'archived' },
];

const COLUMNS: DataColumn<SampleRow>[] = [
  { key: 'id', header: 'ID', cell: (row) => <span className="font-mono text-xs">{row.id}</span> },
  { key: 'name', header: 'Module', cell: (row) => row.name },
  {
    key: 'status',
    header: 'Status',
    cell: (row) => (
      <StatusBadge
        label={row.status}
        tone={
          row.status === 'active' ? 'success' : row.status === 'pending' ? 'warning' : 'neutral'
        }
      />
    ),
  },
];

export default function ShowcaseClient() {
  const [search, setSearch] = useState('');
  const [multi, setMulti] = useState<string[]>(['ts']);
  const [radio, setRadio] = useState('app');
  const [page, setPage] = useState(1);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  return (
    <Container>
      <Section className="space-y-8">
        <Breadcrumb
          items={[{ label: 'Home', href: routes.public.home }, { label: 'Component Showcase' }]}
        />

        <PageHeader
          title="Component Showcase"
          description="Accessible, theme-aware reusable UI primitives, forms, data display, and feedback components."
          actions={
            <>
              <ThemeSwitcher />
              <CopyButton value="npm run generate:feature -- example" label="Copy CLI" />
              <ShareButton title="Component Showcase" />
            </>
          }
        />

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Buttons & Badges</CardTitle>
              <CardDescription>Design-token-driven variants and semantic tones.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => toast.success('Notification triggered!')}>Default</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="ghost">Ghost</Button>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge>Default</Badge>
                <Badge variant="success">Success</Badge>
                <Badge variant="warning">Warning</Badge>
                <Badge variant="info">Info</Badge>
                <Badge variant="destructive">Error</Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Feedback & Dialogs</CardTitle>
              <CardDescription>Loaders, error states, and confirmation dialogs.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <Loader size="sm" />
                <Loader size="md" />
                <Button variant="outline" onClick={() => setConfirmOpen(true)}>
                  Open Confirm
                </Button>
                <Button variant="destructive" onClick={() => setDeleteOpen(true)}>
                  Open Delete
                </Button>
              </div>
              <ErrorState
                title="Sample recoverable error"
                description="Demonstrates the reusable ErrorState with retry action."
                onRetry={() => toast.info('Retried!')}
              />
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Form Controls</CardTitle>
            <CardDescription>
              Accessible inputs with labels, descriptions, and errors.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <TextInput label="Project Name" placeholder="nextjs-core-starter" required />
            <PasswordInput label="API Secret" placeholder="Enter secret" />
            <SearchInput
              placeholder="Search modules..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onClear={() => setSearch('')}
            />
            <DatePicker label="Release Date" />
            <Select
              label="Adapter"
              options={[
                { label: 'Mock Adapter', value: 'mock' },
                { label: 'Spring Boot REST', value: 'spring-boot' },
              ]}
            />
            <MultiSelect
              label="Capabilities"
              value={multi}
              onChange={setMulti}
              options={[
                { label: 'TypeScript', value: 'ts' },
                { label: 'Tailwind', value: 'tw' },
                { label: 'TanStack Query', value: 'tq' },
              ]}
            />
            <RadioGroup
              name="architecture"
              label="Architecture"
              value={radio}
              onChange={setRadio}
              options={[
                { label: 'App Router', value: 'app' },
                { label: 'BFF Proxy', value: 'bff' },
              ]}
            />
            <div className="space-y-3">
              <TextArea label="Notes" placeholder="Optional architectural notes..." />
              <Checkbox label="Enable strict mode validation" defaultChecked />
              <SubmitButton>Save Preferences</SubmitButton>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Data Display</CardTitle>
            <CardDescription>Typed DataTable with StatusBadge and Pagination.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <DataTable data={SAMPLE_DATA} columns={COLUMNS} getRowKey={(row) => row.id} />
            <Pagination page={page} totalPages={3} onPageChange={setPage} />
          </CardContent>
        </Card>
      </Section>

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Confirm action"
        description="Are you sure you want to proceed with this action?"
        onConfirm={() => {
          setConfirmOpen(false);
          toast.success('Confirmed!');
        }}
      />
      <DeleteDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        onConfirm={() => {
          setDeleteOpen(false);
          toast.success('Deleted!');
        }}
      />
    </Container>
  );
}
