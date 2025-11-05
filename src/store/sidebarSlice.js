import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isCollapsed: false,
  expandedSections: {
    messaging: true,
    senders: true,
  },
};

const sidebarSlice = createSlice({
  name: "sidebar",
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.isCollapsed = !state.isCollapsed;
    },
    setSidebarCollapsed: (state, action) => {
      state.isCollapsed = action.payload;
    },
    toggleSection: (state, action) => {
      const section = action.payload;
      state.expandedSections[section] = !state.expandedSections[section];
    },
    setExpandedSections: (state, action) => {
      state.expandedSections = action.payload;
    },
  },
});

export const { toggleSidebar, setSidebarCollapsed, toggleSection, setExpandedSections } =
  sidebarSlice.actions;

export default sidebarSlice.reducer;
