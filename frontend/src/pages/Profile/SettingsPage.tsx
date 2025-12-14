import { Card } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { useAuthStore } from '@/store/authStore'
import { useUIStore } from '@/store/uiStore'

export default function SettingsPage() {
  const { logout } = useAuthStore()
  const { theme, toggleTheme } = useUIStore()

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Settings</h1>

      <Card className="p-6">
        <h2 className="text-xl font-bold mb-6">Preferences</h2>

        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <Label className="text-base">Dark Mode</Label>
              <p className="text-sm text-slate-500">Toggle dark/light theme</p>
            </div>
            <Button variant="outline" onClick={toggleTheme}>
              Current: {theme}
            </Button>
          </div>

          <hr />

          <div>
            <Label className="text-base">Account</Label>
            <p className="text-sm text-slate-500 mb-4">Manage your account settings</p>
            <Button variant="destructive" onClick={logout}>
              Logout
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
