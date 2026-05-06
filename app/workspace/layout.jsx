import {Provider} from "./provider";


//layout basically creates a layout or outer sturcture for this particular page
//children which is this page is auto passed to layout

export default function layout({ children }) {
  return <Provider>{children}</Provider>;
}