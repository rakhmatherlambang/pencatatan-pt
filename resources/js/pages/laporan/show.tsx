import { Head, Link } from '@inertiajs/react';
import { ChevronLeft, Printer, Edit, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { index as laporanIndex, edit as laporanEdit } from '@/routes/laporan';

interface Laporan {
    id: number;
    jenis_pelaporan: string;
    nama_kapal: string;
    periode_bulan: string;
    periode_tahun: number;
    tanggal_masuk: string;
    agen: string;
    shipper: string;
    jenis_barang: string;
    tonase: number;
    status: 'draft' | 'final';
    total_pembayaran_keseluruhan: number;
    grup_biaya: {
        nama_grup: string;
        total_grup: number;
        items: {
            uraian: string;
            nominal: number;
        }[];
    }[];
}

export default function LaporanShow({ laporan }: { laporan: Laporan | null }) {
    if (!laporan) {
        return (
            <div className="flex items-center justify-center h-full p-20">
                <p className="text-muted-foreground italic">Laporan tidak ditemukan atau sedang dalam pengembangan.</p>
            </div>
        );
    }

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(amount);
    };

    return (
        <>
            <Head title={`Detail Laporan ${laporan.nama_kapal}`} />
            <div className="flex flex-col gap-6 p-6 max-w-5xl mx-auto">
                <div className="flex items-center justify-between print:hidden">
                    <Link href={laporanIndex()}>
                        <Button variant="ghost" className="gap-2">
                            <ChevronLeft className="h-4 w-4" />
                            Kembali
                        </Button>
                    </Link>
                    <div className="flex gap-2">
                        <Button variant="outline" className="gap-2" onClick={() => window.print()}>
                            <Printer className="h-4 w-4" />
                            Cetak PDF
                        </Button>
                        {laporan.status === 'draft' && (
                            <Link href={laporanEdit(laporan.id)}>
                                <Button className="gap-2">
                                    <Edit className="h-4 w-4" />
                                    Edit Laporan
                                </Button>
                            </Link>
                        )}
                    </div>
                </div>

                <div className="bg-white p-8 border rounded-lg shadow-sm print:shadow-none print:border-none">
                    <div className="text-center space-y-2 mb-8 border-b pb-8">
                        <h1 className="text-2xl font-bold uppercase">Laporan Operasional {laporan.jenis_pelaporan}</h1>
                        <p className="text-muted-foreground uppercase font-medium tracking-widest">
                            Periode {laporan.periode_bulan} {laporan.periode_tahun}
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-8 mb-8">
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="font-medium text-muted-foreground">NAMA KAPAL</span>
                                <span className="font-bold">{laporan.nama_kapal}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="font-medium text-muted-foreground">TANGGAL MASUK</span>
                                <span>{laporan.tanggal_masuk}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="font-medium text-muted-foreground">AGEN</span>
                                <span>{laporan.agen}</span>
                            </div>
                        </div>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="font-medium text-muted-foreground">SHIPPER</span>
                                <span>{laporan.shipper}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="font-medium text-muted-foreground">JENIS BARANG</span>
                                <span>{laporan.jenis_barang}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="font-medium text-muted-foreground">TONASE (MT)</span>
                                <span className="font-bold">{laporan.tonase}</span>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-8">
                        {laporan.grup_biaya.map((grup, idx) => (
                            <div key={idx} className="space-y-4">
                                <h3 className="font-bold border-b pb-2 uppercase text-sm tracking-widest">{idx + 1}. {grup.nama_grup}</h3>
                                <table className="w-full text-sm">
                                    <tbody>
                                        {grup.items.map((item, itemIdx) => (
                                            <tr key={itemIdx} className="border-b border-dashed last:border-0">
                                                <td className="py-2 pr-4">{item.uraian}</td>
                                                <td className="py-2 text-right font-medium">{formatCurrency(item.nominal)}</td>
                                            </tr>
                                        ))}
                                        <tr className="bg-muted/30">
                                            <td className="py-3 px-4 font-bold uppercase italic">Total {grup.nama_grup}</td>
                                            <td className="py-3 px-4 text-right font-bold text-lg">{formatCurrency(grup.total_grup)}</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 pt-8 border-t-2 border-primary">
                        <div className="flex justify-between items-center">
                            <div className="uppercase font-black text-xl italic tracking-tighter">Total Pembayaran Keseluruhan</div>
                            <div className="text-3xl font-black text-primary underline decoration-double underline-offset-8">
                                {formatCurrency(laporan.total_pembayaran_keseluruhan)}
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-8 mt-20 text-center text-xs uppercase font-bold tracking-widest">
                        <div className="space-y-16">
                            <p>Menyetujui,</p>
                            <p className="border-t pt-2 mx-4">( .................... )</p>
                        </div>
                        <div className="space-y-16">
                            <p>Mengetahui,</p>
                            <p className="border-t pt-2 mx-4">( .................... )</p>
                        </div>
                        <div className="space-y-16">
                            <p>Dibuat Oleh,</p>
                            <p className="border-t pt-2 mx-4">( .................... )</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

LaporanShow.layout = {
    breadcrumbs: [
        {
            title: 'Laporan',
            href: laporanIndex(),
        },
        {
            title: 'Detail',
        },
    ],
};
