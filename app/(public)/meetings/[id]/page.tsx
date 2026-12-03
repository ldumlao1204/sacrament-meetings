import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import MeetingDetail from '@/components/MeetingDetail';
import { getBaseUrl } from '@/lib/api';
import { formatMeetingDate } from '@/lib/format';
import { getMeetingById, getMeetings } from '@/lib/meetings-db';
import type { SacramentMeeting } from '@/lib/types';

export async function generateStaticParams() {
    const meetings = await getMeetings();
    return meetings.map((meeting) => ({ id: String(meeting.id) }));
}

export async function generateMetadata({ params }: PageProps<'/meetings/[id]'>): Promise<Metadata> {
    const { id } = await params;
    const meeting = /^\d+$/.test(id) ? await getMeetingById(Number(id)) : null;

    if (!meeting) {
        return { title: 'Meeting Not Found' };
    }

    const date = formatMeetingDate(meeting.date);
    return {
        title: date,
        description: `Sacrament meeting program for ${date}: hymns, prayers, and speakers.`,
    };
}

export default async function MeetingPage({ params }: PageProps<'/meetings/[id]'>) {
    const { id } = await params;
    const baseUrl = await getBaseUrl();
    const response = await fetch(`${baseUrl}/api/meetings/${encodeURIComponent(id)}`);

    if (response.status === 400 || response.status === 404) {
        notFound();
    }

    if (!response.ok) {
        throw new Error(`Failed to load meeting ${id}`);
    }

    const meeting: SacramentMeeting = await response.json();

    return <MeetingDetail meeting={meeting} />;
}
