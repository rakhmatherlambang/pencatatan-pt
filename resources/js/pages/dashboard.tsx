import { Head, Link } from '@inertiajs/react';
import { FilePlus, FileText, Ship, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { dashboard } from '@/routes';
import { create as laporanCreate } from '@/routes/laporan';

export default function Dashboard() {
    return (
        <>
            <Head title="Dashboard" />
            <div className="flex flex-col gap-6 p-6">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">Total Laporan</CardTitle>
                            <FileText className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">128</div>
                            <p className="text-xs text-muted-foreground">+4 dari bulan lalu</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">Kapal Aktif</CardTitle>
                            <Ship className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">12</div>
                            <p className="text-xs text-muted-foreground">Bulan ini</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">Total Agen</CardTitle>
                            <Users className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">8</div>
                            <p className="text-xs text-muted-foreground">Tercatat</p>
                        </CardContent>
                    </Card>
                    <Card className="bg-primary text-primary-foreground">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium opacity-80">Omzet Estimasi</CardTitle>
                            <FileText className="h-4 w-4 opacity-80" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">Rp 245M</div>
                            <p className="text-xs opacity-70">Bulan berjalan</p>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Buat Laporan Baru</CardTitle>
                        </CardHeader>
                        <CardContent className="grid grid-cols-2 gap-4">
                            <Link href={laporanCreate({ query: { type: 'JPT' } })}>
                                <Button className="w-full justify-start gap-2" variant="outline">
                                    <FilePlus className="h-4 w-4" />
                                    Laporan JPT
                                </Button>
                            </Link>
                            <Link href={laporanCreate({ query: { type: 'DMP' } })}>
                                <Button className="w-full justify-start gap-2" variant="outline">
                                    <FilePlus className="h-4 w-4" />
                                    Laporan DMP
                                </Button>
                            </Link>
                            <Link href={laporanCreate({ query: { type: 'LANGSIR' } })}>
                                <Button className="w-full justify-start gap-2" variant="outline">
                                    <FilePlus className="h-4 w-4" />
                                    Laporan LANGSIR
                                </Button>
                            </Link>
                            <Link href={laporanCreate({ query: { type: 'PBM' } })}>
                                <Button className="w-full justify-start gap-2" variant="outline">
                                    <FilePlus className="h-4 w-4" />
                                    Laporan PBM
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Aktifitas Terakhir</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="flex items-center gap-4 border-b pb-4 last:border-0 last:pb-0">
                                        <div className="rounded-full bg-muted p-2">
                                            <FileText className="h-4 w-4" />
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-sm font-medium">Laporan JPT - MV. OCEAN STAR</p>
                                            <p className="text-xs text-muted-foreground">Dibuat oleh Operasional 2 jam yang lalu</p>
                                        </div>
                                        <span className="text-xs font-medium text-yellow-600 bg-yellow-50 px-2 py-1 rounded">Draft</span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
