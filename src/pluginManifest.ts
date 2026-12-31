/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Metadata describing the Genetics Lab & Coat Explorer Plugin package.
 * PART 2 — FOR AI / DEVELOPERS: Compiled entry metadata exported by `@askkim/pedigree-genetics`.
 */

export interface PluginPackageManifest {
  readonly packageName: string;
  readonly version: string;
  readonly moduleId: string;
  readonly kind: 'route-cluster' | 'panel';
  readonly title: string;
  readonly defaultStatus: 'hidden';
  readonly hostDependencies: readonly string[];
  readonly sourceFileCount: number;
  readonly sourceFiles: readonly string[];
}

export const PLUGIN_MANIFEST: PluginPackageManifest = Object.freeze({
  packageName: '@askkim/pedigree-genetics',
  version: '0.1.0-alpha.3',
  moduleId: 'genetics',
  kind: 'route-cluster',
  title: 'Genetics Lab & Coat Explorer Plugin',
  defaultStatus: 'hidden',
  hostDependencies: Object.freeze([
  "@askkim/pedigree-host",
  "@domain/carrierGenetics",
  "@domain/geneticsEngine",
  "@domain/models",
  "@hooks/workspaceStore/storeFacades"
]),
  sourceFileCount: 11,
  sourceFiles: Object.freeze([
  "src/components/CoatExplorerSandbox.tsx",
  "src/components/ColorGeneticsNotice.tsx",
  "src/components/ColoredGenotypeDisplay.tsx",
  "src/components/FounderAndHeritabilityPanel.tsx",
  "src/components/GeneticsScreen.tsx",
  "src/components/PairingComparisonMatrix.tsx",
  "src/components/animalEditor/AnimalEditorGeneticsSection.tsx",
  "src/components/breeding/GeneticsBreakdownSection.tsx",
  "src/components/herd/HerdCarrierFilter.tsx",
  "src/components/routes/genetics.tsx",
  "src/domain/carrierTestCandidates.ts"
]),
});
