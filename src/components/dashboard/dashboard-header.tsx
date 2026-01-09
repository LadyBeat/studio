"use client";

import * as React from "react";
import { BriefcaseBusiness, Calendar as CalendarIcon, Check, ChevronsUpDown } from "lucide-react";
import type { DateRange } from "react-day-picker";
import { addDays, format } from "date-fns";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { AIInsights } from "./ai-insights";
import { ThemeToggle } from "../theme-toggle";
import type { Requisition } from "@/lib/data";


type Filters = {
  branch: string;
  user: string;
  status: string;
  dateRange: DateRange | undefined;
};

interface DashboardHeaderProps {
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
  users: { value: string; label: string }[];
  branches: { value: string; label: string }[];
  data: Requisition[];
}

function UserCombobox({ value, onChange, users }: { value: string, onChange: (value: string) => void, users: { value: string; label: string }[] }) {
  const [open, setOpen] = React.useState(false)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-[200px] justify-between"
        >
          {value === 'all'
            ? "Todos los usuarios"
            : users.find((user) => user.value === value)?.label}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0">
        <Command>
          <CommandInput placeholder="Buscar usuario..." />
          <CommandList>
            <CommandEmpty>No se encontró el usuario.</CommandEmpty>
            <CommandGroup>
              <CommandItem
                onSelect={() => {
                  onChange("all")
                  setOpen(false)
                }}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    value === "all" ? "opacity-100" : "opacity-0"
                  )}
                />
                Todos los usuarios
              </CommandItem>
              {users.map((user) => (
                <CommandItem
                  key={user.value}
                  value={user.label}
                  onSelect={(currentValue) => {
                    const selectedUser = users.find(u => u.label.toLowerCase() === currentValue);
                    onChange(selectedUser ? selectedUser.value : "all")
                    setOpen(false)
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      value === user.value ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {user.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}


export function DashboardHeader({ filters, setFilters, users, branches, data }: DashboardHeaderProps) {
  const { branch, user, status, dateRange } = filters;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
            <BriefcaseBusiness className="h-7 w-7 text-primary" />
            <h1 className="text-2xl font-bold tracking-tight">Requisitions Insights</h1>
        </div>
        <div className="flex items-center gap-2">
            <AIInsights data={data} />
            <ThemeToggle />
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Select value={branch} onValueChange={(value) => setFilters(f => ({ ...f, branch: value }))}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Sucursal" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas las sucursales</SelectItem>
            {branches.map(b => <SelectItem key={b.value} value={b.value}>{b.label}</SelectItem>)}
          </SelectContent>
        </Select>

        <UserCombobox value={user} onChange={(value) => setFilters(f => ({ ...f, user: value }))} users={users} />

        <Select value={status} onValueChange={(value) => setFilters(f => ({ ...f, status: value }))}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Estatus" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Pendiente">Pendiente</SelectItem>
          </SelectContent>
        </Select>

        <Popover>
          <PopoverTrigger asChild>
            <Button
              id="date"
              variant={"outline"}
              className={cn(
                "w-[300px] justify-start text-left font-normal",
                !dateRange && "text-muted-foreground"
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {dateRange?.from ? (
                dateRange.to ? (
                  <>
                    {format(dateRange.from, "LLL dd, y")} -{" "}
                    {format(dateRange.to, "LLL dd, y")}
                  </>
                ) : (
                  format(dateRange.from, "LLL dd, y")
                )
              ) : (
                <span>Seleccione un rango de fechas</span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              initialFocus
              mode="range"
              defaultMonth={dateRange?.from}
              selected={dateRange}
              onSelect={(range) => setFilters(f => ({ ...f, dateRange: range }))}
              numberOfMonths={2}
            />
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
}
