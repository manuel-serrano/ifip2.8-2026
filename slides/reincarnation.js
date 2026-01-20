/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/reincarnation.js      */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Mar 19 07:14:05 2025                          */
/*    Last change :  Tue Jan 20 08:54:12 2026 (serrano)                */
/*    Copyright   :  2025-26 Manuel Serrano                            */
/*    -------------------------------------------------------------    */
/*    Reincarnation                                                    */
/*=====================================================================*/

/*---------------------------------------------------------------------*/
/*    import ...                                                       */
/*---------------------------------------------------------------------*/
import * as impress from "hopimpress-0.6.*.hz";
import { LSTINPUTLISTING } from "../listings.js";
import { V } from "../utils.mjs";

export { reincarnation };

/*---------------------------------------------------------------------*/
/*    V ...                                                            */
/*---------------------------------------------------------------------*/
function V(attrs) {
   return <span class="var">${attrs.id}</span>;
}

/*---------------------------------------------------------------------*/
/*    reincarnation ...                                                */
/*---------------------------------------------------------------------*/
const reincarnation = <impress.slide title="Reincarnation">
   
   <div class="title">Reincarnation</div>
   
   <div class="scroll">
       <div class="codes">
       <div class="terse">(!<V id="s"/>; 1; <V id="s"/>.pre ? !<V id="o"/>, 0\<V id="s"/>)*</div>
       <div class="code" step="1-2">
         <lstinputlisting language="hiphop" src="src/reincarnation.hh.mjs" linerange="1-15"/>
       </div>
   
       <div class="terse" step="2">(1; <V id="s"/>.pre ? !<V id="o"/>, !<V id="s"/>\<V id="s"/>)*</div>
       <div class="code" step="2">
         <lstinputlisting language="hiphop" src="src/reincarnation.hh.mjs" linerange="17-31"/>
       </div>
     </div>
   </div>
   
</impress.slide>;

/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
reincarnation.css = <style>
.scroll {
   overflow: hidden;
   position: absolute;
   top: 3ex;
   left: 0.2em;
   right: 0.2em;
   bottom: 0;
   height: 80%;
}
		 
.codes {
   position: absolute;
   top: 0;
   left: 0;
   right: 0;
   bottom: 0;
   transition: 1s all;
}

.terse {
   font-size: 50%;
   margin-left: auto;
   margin-right: auto;
   text-align: center;
}

[data-step="2"] .codes,
[data-step="3"] .codes {
   top: -13ex;      
}
  
</style>
