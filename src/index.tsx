import { definePlugin } from "@decky/api";
import {
  afterPatch, basicAppDetailsSectionStylerClasses, findVar, Focusable,
  Navigation, playSectionClasses,
} from "@decky/ui";
import { cloneElement, type ReactElement, type ReactNode } from "react";
import { FaShoppingCart } from "react-icons/fa";

type Overview = { appid: number; BIsModOrShortcut(): boolean };
type Row = ReactElement<{ className: string; children: ReactNode[] }>;
type Actions = ReactElement<{ children: Row[] }>;

function StoreButton({ appid }: { appid: number }) {
  return (
    <Focusable>
      <Focusable
        role="button"
        aria-label="Store Page"
        onOKActionDescription="Store Page"
        className={`${playSectionClasses.MenuButton} quickstore-button`}
        onActivate={() => Navigation.NavigateToSteamWeb(`https://store.steampowered.com/app/${appid}/`)}
      >
        <style>{`
          .quickstore-button:is(.gpfocus, :focus-visible) svg path {
            fill: #000 !important;
          }
        `}</style>
        <FaShoppingCart size={23} />
      </Focusable>
    </Focusable>
  );
}

export default definePlugin(() => {
  const actions = findVar(value =>
    typeof value?.render === "function" &&
    value.render.toString().includes("bShowStreamingSelector") &&
    value.render.toString().includes("statusPanelType")
  );

  const patch = actions && afterPatch(actions, "render", ([props], view: Actions) => {
    const overview: Overview = props.overview;
    if (!overview?.appid || overview.BIsModOrShortcut() || !Array.isArray(view?.props.children)) return view;
    const rows = view.props.children.map(row => {
      if (row?.props?.className !== basicAppDetailsSectionStylerClasses.AppButtons ||
          !Array.isArray(row.props.children)) return row;
      return cloneElement(row, {}, <StoreButton key="quickstore" appid={overview.appid} />, ...row.props.children);
    });
    return cloneElement(view, {}, ...rows);
  });

  return {
    name: "QuickStore",
    icon: <FaShoppingCart />,
    onDismount: () => patch?.unpatch(),
  };
});
