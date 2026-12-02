"use client";

import * as React from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PageHeader } from "@/components/shared";
import { projects } from "@/lib/data";

export default function SpendLimitsPage() {
  const [orgCap, setOrgCap] = React.useState("2000");
  const [hardCap, setHardCap] = React.useState(false);
  const [alertAt, setAlertAt] = React.useState("80");
  const [caps, setCaps] = React.useState<Record<string, string>>({});

  return (
    <>
      <PageHeader
        title="Spend limits"
        description="Cap monthly overage spend for the organization and for each project."
        actions={
          <Button data-testid="save-spend-limits" onClick={() => toast.success("Spend limits saved")}>
            Save limits
          </Button>
        }
      />
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-1" data-testid="org-spend-limit">
          <CardHeader>
            <CardTitle>Organization limit</CardTitle>
            <CardDescription>Applies to all overage across projects</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="org-cap">Monthly limit (USD)</Label>
              <Input id="org-cap" inputMode="numeric" value={orgCap} onChange={(e) => setOrgCap(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Email alert at</Label>
              <Select value={alertAt} onValueChange={(v) => setAlertAt(v as string)}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="50">50% of the limit</SelectItem>
                  <SelectItem value="80">80% of the limit</SelectItem>
                  <SelectItem value="100">100% of the limit</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-start justify-between gap-4 rounded-lg border p-3">
              <div className="space-y-1">
                <Label htmlFor="hard-cap">Hard cap</Label>
                <p className="text-xs text-muted-foreground">Pause deployments and return 402 for metered requests once the limit is reached.</p>
              </div>
              <Switch id="hard-cap" checked={hardCap} onCheckedChange={setHardCap} />
            </div>
          </CardContent>
        </Card>
        <Card className="lg:col-span-2 py-0" data-testid="project-spend-limits">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-4">Project</TableHead>
                <TableHead>Spent this period</TableHead>
                <TableHead className="w-44">Monthly limit (USD)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {projects.map((p, i) => (
                <TableRow key={p.slug}>
                  <TableCell className="pl-4 font-medium">{p.name}</TableCell>
                  <TableCell className="text-muted-foreground">${(i * 137 + 42).toLocaleString()}</TableCell>
                  <TableCell>
                    <Input
                      aria-label={`Monthly limit for ${p.name}`}
                      placeholder="No limit"
                      inputMode="numeric"
                      value={caps[p.slug] ?? ""}
                      onChange={(e) => setCaps((c) => ({ ...c, [p.slug]: e.target.value }))}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </>
  );
}
