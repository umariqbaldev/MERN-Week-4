/**
 * Dashboard settings page — route: /dashboard/settings
 * Rendered by: app/dashboard/settings/page.tsx
 *
 * Nested inside dashboard/layout.tsx — gets the dashboard sub-nav.
 * Also nested inside app/layout.tsx — gets the root Header.
 *
 * P3: The nested layout tree is:
 *   RootLayout (Header)
 *     └─ DashboardLayout (sub-nav)
 *         └─ SettingsPage (this content)
 */
export default function SettingsPage() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Settings</h2>

      <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
        <h3 className="mb-4 font-semibold">Preferences</h3>

        <div className="space-y-3">
          <SettingRow label="Email notifications" value="Enabled" />
          <SettingRow label="Dark mode" value="System" />
          <SettingRow label="Language" value="English" />
          <SettingRow label="Timezone" value="UTC+5" />
        </div>
      </div>

      <p className="text-sm text-gray-500 dark:text-gray-400">
        Navigate back to &quot;Overview&quot; using the dashboard sub-nav above.
        Notice how the main Header and dashboard sub-nav both stay mounted —
        only this settings content swaps out.
      </p>
    </div>
  );
}

function SettingRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-gray-100 pb-2 dark:border-gray-700">
      <span className="text-sm text-gray-600 dark:text-gray-400">{label}</span>
      <span className="text-sm font-medium">{value}</span>
    </div>
  );
}
