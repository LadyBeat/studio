
"use client";

import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import type { Requisition } from "@/lib/data";
import { Badge } from "../ui/badge";
import { differenceInDays, parseISO } from "date-fns";

const calculateDelays = (req: Requisition) => {
  const today = new Date();
  const submission = parseISO(req.submissionDate);
  const authorization = req.authorizationDate ? parseISO(req.authorizationDate) : null;
  const oc = req.purchaseOrderDate ? parseISO(req.purchaseOrderDate) : null;

  const authDelay = authorization ? differenceInDays(authorization, submission) : differenceInDays(today, submission);
  const ocDelay = authorization && !oc ? differenceInDays(today, authorization) : (authorization && oc ? differenceInDays(oc, authorization) : 0);
  const totalDelay = differenceInDays(today, submission);

  return { totalDelay, authDelay, ocDelay };
};

export function CriticalRequisitionsTable({ data }: { data: Requisition[] }) {
  const criticalRequisitions = data
    .map(req => ({ ...req, delays: calculateDelays(req) }))
    .filter(req => req.delays.totalDelay > 3 && req.status === 'Pendiente de OC');

  return (
    <Card className="col-span-1 md:col-span-2">
      <CardHeader>
        <CardTitle>Requisiciones Críticas</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Sucursal</TableHead>
                <TableHead>Tipo Req.</TableHead>
                <TableHead>ID</TableHead>
                <TableHead>Usuario</TableHead>
                <TableHead>F. Emisión</TableHead>
                <TableHead>F. Autorización</TableHead>
                <TableHead className="text-right">Demora Total</TableHead>
                <TableHead className="text-right">Demora Autorizar</TableHead>
                <TableHead className="text-right">Demora OC</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {criticalRequisitions.length > 0 ? (
                criticalRequisitions.map((req) => (
                  <TableRow key={req.id}>
                    <TableCell>{req.branch}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{req.requisitionType}</Badge>
                    </TableCell>
                    <TableCell className="font-medium">{req.id}</TableCell>
                    <TableCell>{req.user}</TableCell>
                    <TableCell>{req.submissionDate}</TableCell>
                    <TableCell>{req.authorizationDate || "-"}</TableCell>
                    <TableCell className="text-right">
                       <Badge variant="destructive">{req.delays.totalDelay} días</Badge>
                    </TableCell>
                    <TableCell className="text-right">{req.delays.authDelay} días</TableCell>
                    <TableCell className="text-right">{req.delays.ocDelay} días</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={9} className="text-center">
                    No hay requisiciones críticas por el momento.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
