import React from 'react'
import { Clock, Video, MoreHorizontal } from 'lucide-react'
import { Card, CardContent } from '@/shared/components/card'

interface MeetingReminderProps {
  title?: string
  meetingTitle?: string
  time?: string
  onStartMeeting?: () => void
}

export function MeetingReminder({
  title = 'Reminders',
  meetingTitle = 'Meeting with Arc Company',
  time = '02.00 pm - 04.00 pm',
  onStartMeeting
}: MeetingReminderProps) {
  return (
    <Card className="border border-gray-100 rounded-2xl shadow-xs bg-white">
      <div className="p-6 pb-2 flex justify-between items-center">
        <h3 className="font-bold text-[#111827] text-base">{title}</h3>
        <button className="h-8 w-8 flex items-center justify-center text-gray-400 hover:text-gray-600">
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </div>
      <CardContent className="p-6">
        <div className="space-y-4">
          <div>
            <h4 className="text-lg font-bold text-gray-800 tracking-tight">{meetingTitle}</h4>
            <div className="flex items-center gap-1.5 text-xs text-gray-400 mt-1.5">
              <Clock className="h-3.5 w-3.5" /> Time: {time}
            </div>
          </div>
          <button
            onClick={onStartMeeting}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#134e3a] text-white text-xs font-bold hover:bg-[#0e3c2c] transition-colors"
          >
            <Video className="h-4 w-4" /> Start Meeting
          </button>
        </div>
      </CardContent>
    </Card>
  )
}
