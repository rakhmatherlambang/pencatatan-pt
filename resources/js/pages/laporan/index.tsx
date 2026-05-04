import { Head, Link } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { index as laporanIndex, create as laporanCreate } from '@/routes/laporan';

interface Laporan {
    id: number;
    jenis_pelaporan: string;
    nama_kapal: string;
    periode_bulan: string;
    periode_tahun: number;
    status: 'draft' | 'final';
    created_at: string;
}

export default function LaporanIndex({ laporans }: { laporans: Laporan[] }) {
    return (
        <>
            <Head title="Riwayat Laporan" />
            <div className="flex flex-col gap-6 p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Riwayat Laporan</h1>
                        <p className="text-muted-foreground text-sm">Kelola semua laporan operasional JPT, DMP, LANGSIR, dan PBM.</p>
                    </div>
                    <div className="flex gap-2">
                        <Link href={laporanCreate({ query: { type: 'JPT' } })}>
                            <Button>
                                <Plus className="mr-2 h-4 w-4" />
                                JPT
                            </Button>
                        </Link>
                        <Link href={laporanCreate({ query: { type: 'DMP' } })}>
                            <Button variant="secondary">
                                <Plus className="mr-2 h-4 w-4" />
                                DMP
                            </Button>
                        </Link>
                        <Link href={laporanCreate({ query: { type: 'LANGSIR' } })}>
                            <Button variant="outline">
                                <Plus className="mr-2 h-4 w-4" />
                                LANGSIR
                            </Button>
                        </Link>
                        <Link href={laporanCreate({ query: { type: 'PBM' } })}>
                            <Button variant="ghost">
                                <Plus className="mr-2 h-4 w-4" />
                                PBM
                            </Button>
                        </Link>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Daftar Laporan</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-muted/50 border-b">
                                    <tr>
                                        <th className="px-4 py-3 font-medium">Jenis</th>
                                        <th className="px-4 py-3 font-medium">Kapal</th>
                                        <th className="px-4 py-3 font-medium">Periode</th>
                                        <th className="px-4 py-3 font-medium">Status</th>
                                        <th className="px-4 py-3 font-medium">Tanggal</th>
                                        <th className="px-4 py-3 font-medium text-right">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y">
                                    {laporans.length === 0 ? (
                                        <tr>
                                            <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">
                                                Belum ada laporan yang dibuat.
                                            </td>
                                        </tr>
                                    ) : (
                                        laporans.map((laporan) => (
                                            <tr key={laporan.id} className="hover:bg-muted/30 transition-colors">
                                                <td className="px-4 py-3">
                                                    <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                                                        {laporan.jenis_pelaporan}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3 font-medium">{laporan.nama_kapal}</td>
                                                <td className="px-4 py-3">
                                                    {laporan.periode_bulan} {laporan.periode_tahun}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                                        laporan.status === 'final' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                                    }`}>
                                                        {laporan.status}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3 text-muted-foreground">
                                                    {new Date(laporan.created_at).toLocaleDateString()}
                                                </td>
                                                <td className="px-4 py-3 text-right">
                                                    <Link href={laporanIndex()} className="text-primary hover:underline">
                                                        Lihat
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

LaporanIndex.layout = {
    breadcrumbs: [
        {
            title: 'Laporan',
            href: laporanIndex(),
        },
    ],
};
