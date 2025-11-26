
"use client";

import { PageHeader } from "@/components/page-header";
import { courts, districtCourts } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ExternalLink, MapPin } from "lucide-react";
import { useTranslation } from "@/hooks/use-translation";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Court = {
    id: number;
    name: string;
    type: string;
    typeKey: 'supreme' | 'high' | 'district';
    state: string;
    district: string;
    address: string;
    website: string;
};

function CourtTable({ courts }: { courts: Court[] }) {
    const { t } = useTranslation();

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>{t('court_directory.col_name')}</TableHead>
                    <TableHead>{t('court_directory.col_type')}</TableHead>
                    <TableHead>{t('court_directory.col_state')}</TableHead>
                    <TableHead>{t('court_directory.col_address')}</TableHead>
                    <TableHead className="text-right">{t('court_directory.col_website')}</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {courts.map((court) => (
                    <TableRow key={court.id}>
                        <TableCell className="font-medium">
                            {t(`court_directory.courts.${court.id}.name`)}
                        </TableCell>
                        <TableCell>{t(`court_directory.court_types.${court.typeKey}`)}</TableCell>
                        <TableCell>{t(`court_directory.courts.${court.id}.state`)}</TableCell>
                        <TableCell>
                            <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-muted-foreground" />
                                <span>{t(`court_directory.courts.${court.id}.address`)}</span>
                            </div>
                        </TableCell>
                        <TableCell className="text-right">
                            {court.website && (
                                <Button asChild variant="outline" size="sm">
                                    <a
                                        href={court.website}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2"
                                    >
                                        {t('court_directory.visit_website')}
                                        <ExternalLink className="h-4 w-4" />
                                    </a>
                                </Button>
                            )}
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}

export default function CourtDirectoryPage() {
  const { t } = useTranslation();

  return (
    <>
      <PageHeader
        title={t('court_directory.title')}
        description={t('court_directory.description')}
      />
      <Card>
        <CardHeader>
            <CardTitle>{t('court_directory.card_title')}</CardTitle>
        </CardHeader>
        <CardContent>
            <Tabs defaultValue="high-courts">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="high-courts">{t('court_directory.high_courts')}</TabsTrigger>
                    <TabsTrigger value="district-courts">{t('court_directory.district_courts')}</TabsTrigger>
                </TabsList>
                <TabsContent value="high-courts" className="pt-4">
                    <CourtTable courts={courts} />
                </TabsContent>
                <TabsContent value="district-courts" className="pt-4">
                    <CourtTable courts={districtCourts} />
                </TabsContent>
            </Tabs>
        </CardContent>
      </Card>
    </>
  );
}

    