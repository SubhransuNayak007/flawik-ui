import {
  chartRoleOf,
  flattenChartChildren
} from "../chart";
import * as React from "react";
const CANDLE_DEFAULTS = {
  closeKey: "close",
  highKey: "high",
  lowKey: "low",
  openKey: "open"
};
function normalizeScatterFamilyChildren(children, options = {}) {
  return flattenChartChildren(children).map((element, i) => {
    const role = chartRoleOf(element);
    const props = element.props;
    const patch = {
      key: element.key ?? `chart-child-${i}`
    };
    if (role?.series === "candlestick") {
      for (const [prop, fallback] of Object.entries(CANDLE_DEFAULTS)) {
        if (typeof props[prop] !== "string") {
          patch[prop] = fallback;
        }
      }
      if (typeof props.dataKey !== "string") {
        patch.dataKey = patch.closeKey ?? props.closeKey;
      }
      if (typeof props.name !== "string" && options.candleName) {
        patch.name = options.candleName;
      }
    }
    if ((role?.series === "scatter" || role?.series === "bar") && props.color === void 0 && props.fill !== void 0) {
      patch.color = props.fill;
    }
    return React.cloneElement(element, patch);
  });
}
export {
  normalizeScatterFamilyChildren
};
