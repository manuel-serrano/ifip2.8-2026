#!/bin/env -S node --enable-source-maps --no-warnings --loader @hop/hiphop/lib/hiphop-loader.mjs
import * as hh from "@hop/hiphop";

const TTL = 10;

hiphop module prg() {
   in PING, SHUTDOWN;
   out PONG, STATUS;
   signal L = 0;

   exit: loop {
      fork {
	 if (PING.now) {
	    emit PONG(PING.nowval + 1);
	    emit L(0);
	 } else {
	    emit L(L.preval + 1);
	 }
      } par {
	 if (SHUTDOWN.now || L.nowval === TTL) {
	    emit STATUS(L.nowval);
	    break exit;
	 }
      }
      yield;
   }
}

export const mach = new hh.ReactiveMachine(prg);

mach.addEventListener("PONG", e => console.log(mach.age(), e.nowval));
mach.addEventListener("STATUS", e => console.log(mach.age(), e.nowval));

mach.react();
mach.react({PING: 23});
mach.react({PING: 56});
mach.react();
mach.react({SHUTDOWN: 1});
