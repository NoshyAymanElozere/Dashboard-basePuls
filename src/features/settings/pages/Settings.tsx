import React, { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/shared/components/card'
import { Input } from '@/shared/components/input'
import { Button } from '@/shared/components/button'

export default function Settings() {
  const [name, setName] = useState('John Doe')
  const [email, setEmail] = useState('john@erpsuite.com')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#111827]">Settings</h1>
        <p className="text-sm text-gray-500 mt-1">Configure profile details, system setups, and APIs.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="md:col-span-1 space-y-2">
          <button className="w-full text-left py-2.5 px-4 font-bold text-sm bg-gray-50 text-[#134e3a] rounded-xl">Profile Information</button>
          <button className="w-full text-left py-2.5 px-4 font-bold text-sm text-gray-500 hover:bg-gray-50 rounded-xl transition-colors">Preferences</button>
          <button className="w-full text-left py-2.5 px-4 font-bold text-sm text-gray-500 hover:bg-gray-50 rounded-xl transition-colors">Integrations</button>
        </div>

        <div className="md:col-span-2">
          <Card className="border-gray-100">
            <CardHeader className="border-b border-gray-50 px-6 py-4">
              <CardTitle className="text-base font-bold text-gray-800">Profile Information</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase">Full Name</label>
                <Input value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase">Email Address</label>
                <Input value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div className="pt-2">
                <Button className="bg-[#134e3a] hover:bg-[#0e3c2c] text-white">Save Settings</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
