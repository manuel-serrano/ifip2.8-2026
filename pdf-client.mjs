/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/pdf-client.mjs               */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Fri Jan 23 08:28:59 2026                          */
/*    Last change :  Fri Jan 23 08:45:58 2026 (serrano)                */
/*    Copyright   :  2026 Manuel Serrano                               */
/*    -------------------------------------------------------------    */
/*    PDF.js client wrapper                                            */
/*=====================================================================*/

/*---------------------------------------------------------------------*/
/*    The module                                                       */
/*---------------------------------------------------------------------*/
import { getDocument } from "pdfjs.mjs";

export { init };

/*---------------------------------------------------------------------*/
/*    init ...                                                         */
/*---------------------------------------------------------------------*/
function init(file) {
   const { pdfjsLib } = globalThis;

   pdfjsLib.GlobalWorkerOptions.workerSrc = 'pdf.worker.mjs';

   console.log("loading", file);

   const loadingTask = pdfjsLib.getDocument(file);
   loadingTask.promise.then(function(pdf) {
      // you can now use *pdf* here
      console.log("LOADED...");
   });
}

