import { Head, useForm } from '@inertiajs/react';
import { Plus, Trash2, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { index as laporanIndex, store as laporanStore } from '@/routes/laporan';
import { useMemo, useEffect } from 'react';

interface LaporanItem {
    uraian: string;
    nominal: number;
}

interface LaporanGrup {
    nama_grup: string;
    items: LaporanItem[];
}

interface LaporanForm {
    jenis_pelaporan: string;
    periode_bulan: string;
    periode_tahun: number;
    nama_kapal: string;
    tanggal_masuk: string;
    agen: string;
    shipper: string;
    jenis_barang: string;
    tonase: number;
    grup_biaya: LaporanGrup[];
}

export default function LaporanCreate({ type }: { type: string }) {
    const { data, setData, post, processing, errors } = useForm<LaporanForm>({
        jenis_pelaporan: type,
        periode_bulan: new Date().toLocaleString('default', { month: 'long' }),
        periode_tahun: new Date().getFullYear(),
        nama_kapal: '',
        tanggal_masuk: '',
        agen: '',
        shipper: '',
        jenis_barang: '',
        tonase: 0,
        grup_biaya: [
            {
                nama_grup: '',
                items: [{ uraian: '', nominal: 0 }]
            }
        ]
    });

    const addGrup = () => {
        setData('grup_biaya', [
            ...data.grup_biaya,
            { nama_grup: '', items: [{ uraian: '', nominal: 0 }] }
        ]);
    };

    const removeGrup = (index: number) => {
        const newGrup = [...data.grup_biaya];
        newGrup.splice(index, 1);
        setData('grup_biaya', newGrup);
    };

    const addItem = (grupIndex: number) => {
        const newGrup = [...data.grup_biaya];
        newGrup[grupIndex].items.push({ uraian: '', nominal: 0 });
        setData('grup_biaya', newGrup);
    };

    const removeItem = (grupIndex: number, itemIndex: number) => {
        const newGrup = [...data.grup_biaya];
        newGrup[grupIndex].items.splice(itemIndex, 1);
        setData('grup_biaya', newGrup);
    };

    const updateGrupName = (index: number, name: string) => {
        const newGrup = [...data.grup_biaya];
        newGrup[index].nama_grup = name;
        setData('grup_biaya', newGrup);
    };

    const updateItem = (grupIndex: number, itemIndex: number, field: keyof LaporanItem, value: string | number) => {
        const newGrup = [...data.grup_biaya];
        if (field === 'nominal') {
            newGrup[grupIndex].items[itemIndex].nominal = Number(value) || 0;
        } else {
            newGrup[grupIndex].items[itemIndex].uraian = value as string;
        }
        setData('grup_biaya', newGrup);
    };

    const grupTotals = useMemo(() => {
        return data.grup_biaya.map(grup => 
            grup.items.reduce((sum, item) => sum + item.nominal, 0)
        );
    }, [data.grup_biaya]);

    const overallTotal = useMemo(() => {
        return grupTotals.reduce((sum, total) => sum + total, 0);
    }, [grupTotals]);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(laporanStore.url());
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(amount);
    };

    return (
        <>
            <Head title={`Buat Laporan ${type}`} />
            <form onSubmit={submit} className="flex flex-col gap-6 p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Buat Laporan {type}</h1>
                        <p className="text-muted-foreground text-sm">Silakan isi data identitas dan rincian biaya.</p>
                    </div>
                    <Button type="submit" disabled={processing} className="gap-2">
                        <Save className="h-4 w-4" />
                        Simpan Laporan
                    </Button>
                </div>

                {/* Header Information */}
                <Card>
                    <CardHeader>
                        <CardTitle>Informasi Utama</CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="nama_kapal">Nama Kapal</Label>
                            <Input 
                                id="nama_kapal" 
                                value={data.nama_kapal} 
                                onChange={e => setData('nama_kapal', e.target.value)}
                                placeholder="Masukkan nama kapal"
                                required
                            />
                            {errors.nama_kapal && <p className="text-red-500 text-xs">{errors.nama_kapal}</p>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="periode_bulan">Bulan</Label>
                            <Input 
                                id="periode_bulan" 
                                value={data.periode_bulan} 
                                onChange={e => setData('periode_bulan', e.target.value)}
                                placeholder="Misal: April"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="periode_tahun">Tahun</Label>
                            <Input 
                                id="periode_tahun" 
                                type="number"
                                value={data.periode_tahun} 
                                onChange={e => setData('periode_tahun', parseInt(e.target.value))}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="agen">Agen</Label>
                            <Input 
                                id="agen" 
                                value={data.agen} 
                                onChange={e => setData('agen', e.target.value)}
                                placeholder="Nama agen"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="shipper">Shipper</Label>
                            <Input 
                                id="shipper" 
                                value={data.shipper} 
                                onChange={e => setData('shipper', e.target.value)}
                                placeholder="Nama shipper"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="jenis_barang">Jenis Barang</Label>
                            <Input 
                                id="jenis_barang" 
                                value={data.jenis_barang} 
                                onChange={e => setData('jenis_barang', e.target.value)}
                                placeholder="Jenis barang"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="tonase">Tonase (MT)</Label>
                            <Input 
                                id="tonase" 
                                type="number"
                                step="0.001"
                                value={data.tonase} 
                                onChange={e => setData('tonase', parseFloat(e.target.value))}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="tanggal_masuk">Tanggal Masuk</Label>
                            <Input 
                                id="tanggal_masuk" 
                                value={data.tanggal_masuk} 
                                onChange={e => setData('tanggal_masuk', e.target.value)}
                                placeholder="DD/MM/YYYY"
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* Dynamic Cost Groups */}
                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-semibold">Rincian Biaya</h2>
                        <Button type="button" variant="outline" onClick={addGrup} className="gap-2">
                            <Plus className="h-4 w-4" />
                            Tambah Grup Biaya
                        </Button>
                    </div>

                    {data.grup_biaya.map((grup, grupIndex) => (
                        <Card key={grupIndex} className="border-l-4 border-l-primary">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <div className="flex-1 max-w-sm">
                                    <Input 
                                        placeholder="Nama Grup (Misal: PELINDO)" 
                                        value={grup.nama_grup}
                                        onChange={e => updateGrupName(grupIndex, e.target.value)}
                                        className="font-bold text-lg"
                                    />
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="text-right">
                                        <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Subtotal Grup</p>
                                        <p className="text-lg font-bold text-primary">{formatCurrency(grupTotals[grupIndex])}</p>
                                    </div>
                                    <Button 
                                        type="button" 
                                        variant="ghost" 
                                        size="icon" 
                                        onClick={() => removeGrup(grupIndex)}
                                        disabled={data.grup_biaya.length === 1}
                                        className="text-red-500 hover:text-red-700 hover:bg-red-50"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </CardHeader>
                            <CardContent className="pt-4">
                                <div className="space-y-3">
                                    {grup.items.map((item, itemIndex) => (
                                        <div key={itemIndex} className="flex gap-4 items-start">
                                            <div className="flex-1">
                                                <Input 
                                                    placeholder="Uraian Biaya" 
                                                    value={item.uraian}
                                                    onChange={e => updateItem(grupIndex, itemIndex, 'uraian', e.target.value)}
                                                />
                                            </div>
                                            <div className="w-48">
                                                <Input 
                                                    type="number" 
                                                    placeholder="Nominal" 
                                                    value={item.nominal || ''}
                                                    onChange={e => updateItem(grupIndex, itemIndex, 'nominal', e.target.value)}
                                                    className="text-right"
                                                />
                                            </div>
                                            <Button 
                                                type="button" 
                                                variant="ghost" 
                                                size="icon" 
                                                onClick={() => removeItem(grupIndex, itemIndex)}
                                                disabled={grup.items.length === 1}
                                                className="mt-1"
                                            >
                                                <Trash2 className="h-4 w-4 opacity-50 hover:opacity-100" />
                                            </Button>
                                        </div>
                                    ))}
                                    <Button 
                                        type="button" 
                                        variant="ghost" 
                                        size="sm" 
                                        onClick={() => addItem(grupIndex)}
                                        className="mt-2 text-primary"
                                    >
                                        <Plus className="mr-2 h-4 w-4" />
                                        Tambah Uraian Biaya
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Total Summary */}
                <Card className="bg-primary text-primary-foreground">
                    <CardContent className="p-6 flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium opacity-80 uppercase tracking-widest">Total Pembayaran Keseluruhan</p>
                            <h2 className="text-3xl font-bold">{formatCurrency(overallTotal)}</h2>
                        </div>
                        <Button type="submit" variant="secondary" size="lg" disabled={processing} className="gap-2">
                            <Save className="h-5 w-5" />
                            Finalisasi Laporan
                        </Button>
                    </CardContent>
                </Card>
            </form>
        </>
    );
}

LaporanCreate.layout = {
    breadcrumbs: [
        {
            title: 'Laporan',
            href: laporanIndex(),
        },
        {
            title: 'Buat Laporan',
        },
    ],
};
