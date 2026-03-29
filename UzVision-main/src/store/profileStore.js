import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { mockProfile, profileCompleteness } from '../data/mockUser';

const useProfileStore = create(
  persist(
    (set, get) => ({
      profile: { ...mockProfile },
      completeness: { ...profileCompleteness },
      isSaving: false,

      // Update an entire section of the profile
      updateSection: async (section, data) => {
        set({ isSaving: true });

        // Simulate API call
        await new Promise((r) => setTimeout(r, 800));

        set((state) => {
          const updatedProfile = { ...state.profile, ...data };

          // Recalculate completeness for this section
          const updatedCompleteness = { ...state.completeness };
          if (updatedCompleteness[section]) {
            const sectionDef = updatedCompleteness[section];
            const newCompleted = sectionDef.fields.filter(
              (f) => updatedProfile[f] !== undefined && updatedProfile[f] !== null && updatedProfile[f] !== ''
            );
            updatedCompleteness[section] = {
              ...sectionDef,
              completed: newCompleted,
            };
          }

          return {
            profile: updatedProfile,
            completeness: updatedCompleteness,
            isSaving: false,
          };
        });

        return { success: true };
      },

      // Update a single field
      updateField: (key, value) => {
        set((state) => ({
          profile: { ...state.profile, [key]: value },
        }));
      },

      // Reset to demo data
      resetToDemo: () => {
        set({ profile: { ...mockProfile }, completeness: { ...profileCompleteness } });
      },
    }),
    {
      name: 'govconnect-profile',
      partialize: (state) => ({ profile: state.profile, completeness: state.completeness }),
    }
  )
);

export default useProfileStore;
