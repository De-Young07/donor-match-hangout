declare module '@svg-maps/nigeria' {
  export interface SvgMapLocation {
    id: string;
    name: string;
    path: string;
  }
  export interface SvgMapDefinition {
    label: string;
    viewBox: string;
    locations: SvgMapLocation[];
  }
  const NigeriaMap: SvgMapDefinition;
  export default NigeriaMap;
}
