import { SIDEBAR_DATA, SidebarItem } from './sidebarData';

// Interfaces for the OptimizedSidebar component
export interface SubTab {
  path: string;
  label: string;
  icon: string;
  priority?: 'high' | 'medium' | 'low';
  isBeta?: boolean;
  comingSoon?: boolean;
}

export interface SidebarTab {
  path?: string;
  label: string;
  icon: string;
  children?: SubTab[];
  isBeta?: boolean;
}

/**
 * This function flattens a potentially nested subtab structure into a flat list
 * of subtabs for the OptimizedSidebar component.
 */
function processNestedSubtabs(
  subtabs: SidebarItem[], 
  depth: number = 0, 
  parentLabel?: string
): SubTab[] {
  const result: SubTab[] = [];
  
  subtabs.forEach(subtab => {
    // Add this subtab
    const formattedLabel = depth > 0 
      ? `${'→'.repeat(depth)} ${subtab.label}`
      : subtab.label;
      
    // For deeply nested items, indicate the parent in the label
    const finalLabel = depth > 1 && parentLabel 
      ? `${formattedLabel} (${parentLabel})`
      : formattedLabel;
      
    result.push({
      path: subtab.path,
      label: finalLabel,
      icon: subtab.icon,
      isBeta: subtab.isBeta,
      comingSoon: subtab.comingSoon,
      priority: subtab.label.includes('VibraChat') || subtab.label.includes('Dashboard') 
        ? 'high' 
        : undefined
    });
    
    // If this subtab has children, process them too
    if (subtab.subtabs && subtab.subtabs.length > 0) {
      const nestedSubtabs = processNestedSubtabs(
        subtab.subtabs, 
        depth + 1,
        subtab.label
      );
      result.push(...nestedSubtabs);
    }
  });
  
  return result;
}

/**
 * This function converts the hierarchical SIDEBAR_DATA into the format
 * expected by the OptimizedSidebar component
 */
export function getOptimizedTabs(): SidebarTab[] {
  const optimizedTabs: SidebarTab[] = [];

  // Process each main category from the reorganized sidebar
  SIDEBAR_DATA.forEach(category => {
    // Skip admin category as it's handled separately in App.tsx
    if (category.path === '/admin') return;
    
    // Create the main category tab
    const mainTab: SidebarTab = {
      label: category.label,
      icon: category.icon,
      isBeta: category.isBeta,
      children: []
    };
    
    // Process subtabs if they exist
    if (category.subtabs && category.subtabs.length > 0) {
      const processedSubtabs = processNestedSubtabs(category.subtabs);
      mainTab.children = processedSubtabs;
    }
    
    // Only add tabs with children or a direct path
    if ((mainTab.children && mainTab.children.length > 0) || mainTab.path) {
      optimizedTabs.push(mainTab);
    }
  });

  console.log('Optimized Tabs Structure:', optimizedTabs);
  return optimizedTabs;
}