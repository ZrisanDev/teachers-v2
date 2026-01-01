export interface Professor {
  id: string;
  name: string;
  universities: string[];
  career: string;
  rating: number;
  isWorking: boolean;
}

// Datos falsos para pruebas
const mockProfessors: Professor[] = [
  {
    id: "1",
    name: "Dr. Juan Carlos Pérez García",
    universities: ["UNMSM", "PUCP"],
    career: "Ingeniería de Sistemas",
    rating: 4.8,
    isWorking: true,
  },
  {
    id: "2",
    name: "Dra. María Elena Rodríguez López",
    universities: ["PUCP"],
    career: "Ciencias de la Computación",
    rating: 4.9,
    isWorking: true,
  },
  {
    id: "3",
    name: "Ing. Carlos Alberto Fernández",
    universities: ["UNI", "UNALM"],
    career: "Ingeniería Industrial",
    rating: 4.5,
    isWorking: true,
  },
  {
    id: "4",
    name: "Dr. Roberto Miguel Sánchez",
    universities: ["UNMSM"],
    career: "Matemática Aplicada",
    rating: 4.7,
    isWorking: false,
  },
  {
    id: "5",
    name: "Dra. Ana Patricia Vargas",
    universities: ["PUCP", "UPN"],
    career: "Ingeniería de Software",
    rating: 4.6,
    isWorking: true,
  },
  {
    id: "6",
    name: "Ing. Luis Fernando Torres",
    universities: ["UNI"],
    career: "Ingeniería Electrónica",
    rating: 4.4,
    isWorking: false,
  },
  {
    id: "7",
    name: "Dr. Pedro José Martínez",
    universities: ["UNALM", "UNMSM"],
    career: "Ingeniería Agrónoma",
    rating: 4.3,
    isWorking: true,
  },
  {
    id: "8",
    name: "Dra. Carmen Rosa Díaz",
    universities: ["UPN"],
    career: "Administración de Empresas",
    rating: 4.2,
    isWorking: true,
  },
  {
    id: "9",
    name: "Ing. Jorge Luis Ramírez",
    universities: ["PUCP", "UNI"],
    career: "Ingeniería Civil",
    rating: 4.7,
    isWorking: true,
  },
  {
    id: "10",
    name: "Dr. Francisco Javier Morales",
    universities: ["UNMSM"],
    career: "Física Aplicada",
    rating: 4.5,
    isWorking: false,
  },
  {
    id: "11",
    name: "Dra. Sofía Isabel Gutiérrez",
    universities: ["UPN", "PUCP"],
    career: "Ingeniería de Telecomunicaciones",
    rating: 4.8,
    isWorking: true,
  },
  {
    id: "12",
    name: "Ing. Miguel Ángel Castillo",
    universities: ["UNI", "UNMSM"],
    career: "Ingeniería Mecánica",
    rating: 4.4,
    isWorking: true,
  },
];

const universityMap: Record<string, string> = {
  unmsm: "UNMSM",
  pucp: "PUCP",
  uni: "UNI",
  unalm: "UNALM",
  upn: "UPN",
};

export interface SearchParams {
  professor: string;
  university: string;
}

export async function searchProfessors({
  professor,
  university,
}: SearchParams): Promise<Professor[]> {
  // Simular delay de red
  await new Promise((resolve) => setTimeout(resolve, 800));

  const universityName = universityMap[university.toLowerCase()];

  if (!universityName) {
    return [];
  }

  // Filtrar profesores por nombre y universidad
  const results = mockProfessors.filter((prof) => {
    const nameMatch = prof.name
      .toLowerCase()
      .includes(professor.toLowerCase());
    const universityMatch = prof.universities.includes(universityName);
    return nameMatch && universityMatch;
  });

  return results;
}
