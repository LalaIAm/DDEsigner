"use client";

import { BrowserRouter, Route, Routes, useNavigate, useParams } from "react-router-dom";
import { AppShell } from "@/components/AppShell";
import { EmptyDeck } from "@/components/EmptyDeck";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CreateDeckPage } from "@/pages/CreateDeckPage";
import { LandingPage } from "@/pages/LandingPage";
import { WorkspacePage as DeckWorkspacePage } from "@/pages/WorkspacePage";

function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-3">
      <p className="font-[var(--font-body)] text-xs uppercase tracking-[0.16em] text-[#D4A373]">
        {eyebrow}
      </p>
      <h2 className="max-w-3xl font-[var(--font-heading)] text-4xl leading-10 tracking-[-0.02em] text-[#F3F0EA] md:text-5xl md:leading-[52px]">
        {title}
      </h2>
      <p className="max-w-2xl font-[var(--font-body)] text-base leading-7 text-[#8E8A97]">
        {children}
      </p>
    </section>
  );
}

function DashboardPage() {
  const navigate = useNavigate();
  const hasDecks = false;

  return (
    <div className="flex flex-col gap-6">
      <PageIntro eyebrow="Dashboard" title="Track deck projects from idea to export.">
        Review active decks, generation progress, quality status, and subscription usage from one
        cinematic workspace.
      </PageIntro>

      {hasDecks ? (
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["Active decks", "3"],
            ["Cards generated", "42"],
            ["Exports ready", "2"],
          ].map(([label, value]) => (
            <Card key={label}>
              <CardHeader>
                <CardDescription>{label}</CardDescription>
                <CardTitle className="text-4xl">{value}</CardTitle>
              </CardHeader>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyDeck onCreate={() => navigate("/create")} />
      )}
    </div>
  );
}

function WorkspacePage() {
  const { deckId } = useParams();

  return <DeckWorkspacePage deckId={deckId} />;
}

function LibraryPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-6">
      <PageIntro eyebrow="Library" title="Collect reusable decks, styles, and exports.">
        Store approved Style Bibles, generated deck assets, export jobs, and future marketplace
        templates.
      </PageIntro>
      <EmptyDeck onCreate={() => navigate("/create")} className="bg-[#121113]/70" />
    </div>
  );
}

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-6">
      <PageIntro eyebrow="Not found" title="This route is not part of the deck workspace.">
        Return to the dashboard to continue designing decks.
      </PageIntro>
      <div>
        <Button variant="secondary" onClick={() => navigate("/dashboard")}>
          Open dashboard
        </Button>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route element={<AppShell />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/create" element={<CreateDeckPage />} />
          <Route path="/workspace" element={<DeckWorkspacePage />} />
          <Route path="/workspace/:deckId" element={<WorkspacePage />} />
          <Route path="/library" element={<LibraryPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
