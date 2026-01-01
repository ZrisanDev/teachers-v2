"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Field, FieldLabel, FieldContent } from "@/components/ui/field";
import { Button } from "@/components/ui/button";

interface ButtonFilterProps {
  professorName: string;
  selectedUniversity: string;
  onUniversityChange: (value: string) => void;
}

export function ButtonFilter({
  professorName,
  selectedUniversity,
  onUniversityChange,
}: ButtonFilterProps) {
  const [open, setOpen] = useState(false);
  const [tempUniversity, setTempUniversity] = useState("");

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (isOpen) {
      setTempUniversity(selectedUniversity);
    }
  };

  const handleApplyFilter = () => {
    onUniversityChange(tempUniversity);
    setOpen(false);
  };

  const handleCancel = () => {
    setTempUniversity(selectedUniversity);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <button className="flex-1 sm:flex-none w-auto sm:w-14 h-12 flex items-center justify-center bg-black/5 dark:bg-white/5 border border-black dark:border-white/10 rounded-xl hover:bg-black/10 dark:hover:bg-white/10 hover:border-black/50 dark:hover:border-white/20 transition-all">
          <SlidersHorizontal className="w-5 h-5 text-foreground" />
        </button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Filtrar búsqueda</DialogTitle>
          <DialogDescription>
            Selecciona una universidad para buscar al profesor{" "}
            {professorName && (
              <span className="font-semibold">{professorName}</span>
            )}
            .
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4 py-4">
          <Field>
            <FieldLabel htmlFor="university">Universidad *</FieldLabel>
            <FieldContent>
              <Select value={tempUniversity} onValueChange={setTempUniversity}>
                <SelectTrigger id="university" className="w-full">
                  <SelectValue placeholder="Selecciona una universidad" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="unmsm">
                    Universidad Nacional Mayor de San Marcos
                  </SelectItem>
                  <SelectItem value="pucp">
                    Pontificia Universidad Católica del Perú
                  </SelectItem>
                  <SelectItem value="uni">
                    Universidad Nacional de Ingeniería
                  </SelectItem>
                  <SelectItem value="unalm">
                    Universidad Nacional Agraria La Molina
                  </SelectItem>
                  <SelectItem value="upn">
                    Universidad Privada del Norte
                  </SelectItem>
                </SelectContent>
              </Select>
            </FieldContent>
          </Field>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={handleCancel}>
            Cancelar
          </Button>
          <Button onClick={handleApplyFilter}>Aplicar filtro</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
