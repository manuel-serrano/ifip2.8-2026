/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/terse.js              */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Tue Jan 13 18:23:31 2026                          */
/*    Last change :  Tue Mar 24 10:18:23 2026 (serrano)                */
/*    Copyright   :  2026 Manuel Serrano                               */
/*    -------------------------------------------------------------    */
/*    Terse syntax                                                     */
/*=====================================================================*/

/*---------------------------------------------------------------------*/
/*    import ...                                                       */
/*---------------------------------------------------------------------*/
import * as impress from "@hop/hopimpress";
import * as circuit from "@hop/hiphop/doc/circuit/circuit.mjs";
import { svg } from "@hop/hiphop/doc/circuit/svg.mjs";
export { terse };

/*---------------------------------------------------------------------*/
/*    L ...                                                            */
/*---------------------------------------------------------------------*/
function L(attrs, text) {
   return <span class="L">${text}</span>;
}

/*---------------------------------------------------------------------*/
/*    terse ...                                                        */
/*---------------------------------------------------------------------*/
const terse = <impress.slide title="Terse syntax">
   <table>
   <tr class="focus"><th>_</th><td>0</td></tr>
   <tr class="focus"><th><tt>yield</tt></th><td>1</td></tr>
   <tr><th><tt>emit S()</tt></th><td>!<l>s</l></td></tr>
   <tr><th><tt>if (S.now) <l>p</l> else <l>q</l></tt></th><td><l>s.now</l> ? <l>p</l>, <l>q</l></td></tr>
   <tr><th><tt>if (S.pre) <l>p</l> else <l>q</l></tt></th><td><l>s.pre</l> ? <l>p</l>, <l>q</l></td></tr>
   <tr class="focus"><th><tt><l>p</l>;<l>q</l></tt></th><td><l>p</l>;<l>q</l></td></tr>
   <tr class="focus"><th><tt>loop { <l>p</l> }</tt></th><td><l>p</l>*</td></tr>
   <tr class="focus"><th><tt>fork { <l>p</l> } par { <l>q</l> }</tt></th><td><l>p</l>|<l>q</l></td></tr>
   <tr><th><tt>signal S <l>p</l></tt></th><td>let <l>s</l> in <l>p</l></td></tr>
   <tr class="skip"><th><tt>lbl: { <l>p</l> }</tt></th><td>{<l>p</l>}</td></tr>
   <tr class="skip"><th><tt>break lbl</tt></th><td><l>k</l></td></tr>
   <tr class="skip"><th><tt>suspend { <l>p</l> } when (S.now)</tt></th><td><l>s</l> &sup; <l>p</l></td></tr>
   </table>
   <span step="2"/>
</impress.slide>
   
/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
terse.css = <style>
.body {
   font-size: 40%;
}

table {
   margin-left: auto;
   margin-right: auto;
   margin-top: 1ex;
}

table th,
table td {
   text-align: left;
}

table th {
   padding-right: 1em;
}

table td {
   padding-left: 1em;
   font-size: 110%;
   font-family: var(--terse-font);
}

.L {
   font-family: "Latin Modern Roman";
   font-style: italic;
}

tt .L {
   font-weight: normal;
}

.skip {
   transition: 1s all;
}

[data-step="1"] .skip,
[data-step="2"] .skip {
   opacity: 0.3;
}

[data-step="2"] .focus {
   color: var(--blueverydark);
}
</style>;
