export default function Home() {
  return (
    <main className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">AI Workflow</h1>
        <p className="text-muted-foreground text-lg mb-8">
          Web UI for AI Workflow Backend - Coming Soon
        </p>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold mb-2">Organizations</h2>
            <p className="text-muted-foreground">Manage your organizations</p>
          </div>
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold mb-2">Workspaces</h2>
            <p className="text-muted-foreground">Create and manage workspaces</p>
          </div>
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold mb-2">Agents</h2>
            <p className="text-muted-foreground">Configure AI agents</p>
          </div>
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold mb-2">Flows</h2>
            <p className="text-muted-foreground">Build workflow graphs</p>
          </div>
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold mb-2">Executions</h2>
            <p className="text-muted-foreground">Run and monitor flows</p>
          </div>
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold mb-2">Usage</h2>
            <p className="text-muted-foreground">Track token usage</p>
          </div>
        </div>
      </div>
    </main>
  )
}
