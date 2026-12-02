import { createContext, useContext } from 'react';

const PortalContainerContext = createContext<HTMLElement | null>(null);
/** Lets overlays (Modal, Toast) portal into a specific element instead of document.body. */
export const PortalContainerProvider = PortalContainerContext.Provider;
export const usePortalContainer = () => useContext(PortalContainerContext);
