import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Experience = {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  bullets?: string[];
  logo?: string;
};

export type ProfileState = {
  name: string;
  title: string;
  summary: string;
  experiences: Experience[];
};

const initialState: ProfileState = {
  name: "Angga Aria Putra",
  title: "Frontend Developer — React / Vue",
  summary:
    "Saya adalah frontend developer dengan pengalaman membangun aplikasi web pengguna skala menengah-tinggi. Fokus pada React, state management, dan UI yang responsif.",
  experiences: [
    {
      id: "exp1",
      company: "PT. Contoh Teknologi",
      role: "Frontend Developer",
      period: "Jan 2022 - Sekarang",
      description:
        "Memimpin pengembangan UI, migrasi ke TypeScript, dan optimisasi performa aplikasi.",
      bullets: [
        "Membangun modul reusable component library",
        "Optimisasi bundle & meningkatkan Lighthouse score",
        "Implementasi state management dengan Redux/Pinia",
      ],
      logo: "",
    },
    {
      id: "exp2",
      company: "Startup XYZ",
      role: "Frontend Developer",
      period: "Mei 2019 - Des 2021",
      description:
        "Mengembangkan fitur user-facing dan integrasi REST/GraphQL.",
      bullets: [
        "Membuat landing page interaktif dengan parallax",
        "Meningkatkan konversi halaman produk",
      ],
      logo: "",
    },
  ],
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    setProfile: (state, action: PayloadAction<Partial<ProfileState>>) => {
      return { ...state, ...action.payload };
    },
    addExperience: (state, action: PayloadAction<Experience>) => {
      state.experiences.push(action.payload);
    },
    updateExperience: (state, action: PayloadAction<Experience>) => {
      state.experiences = state.experiences.map((e) =>
        e.id === action.payload.id ? action.payload : e
      );
    },
  },
});

export const { setProfile, addExperience, updateExperience } =
  profileSlice.actions;
export default profileSlice.reducer;
