// A quiet continuous bed with a slow celesta phrase, independent of page turns.
export function createAmbience(){
  let bus,playing=false,timer,stopTimer;
  const voices=new Set();
  return function setPlaying(ctx,enabled){
    if(!ctx||playing===enabled)return;
    playing=enabled;
    if(!bus){bus=ctx.createGain();bus.gain.value=0;bus.connect(ctx.destination)}
    clearTimeout(stopTimer);clearInterval(timer);
    const now=ctx.currentTime;
    bus.gain.cancelScheduledValues(now);
    bus.gain.setTargetAtTime(enabled?.125:0,now,enabled?.62:.22);
    function stopVoices(){
      for(const sound of voices){sound.stop();sound.disconnect()}
      voices.clear();
    }
    if(!enabled){stopTimer=setTimeout(stopVoices,1500);return}
    if(voices.size===0){
      const noise=ctx.createBuffer(1,ctx.sampleRate*6,ctx.sampleRate);
      const samples=noise.getChannelData(0);
      for(let i=0;i<samples.length;i++)samples[i]=Math.random()*.32-.16;
      const breeze=ctx.createBufferSource(),filter=ctx.createBiquadFilter();
      breeze.buffer=noise;breeze.loop=true;filter.frequency.value=670;
      breeze.connect(filter).connect(bus);breeze.start();voices.add(breeze);
      for(const f of [146.83,220,293.66,294.15]){
        const tone=ctx.createOscillator(),gain=ctx.createGain();
        tone.frequency.value=f;gain.gain.value=.032;
        tone.connect(gain).connect(bus);tone.start();voices.add(tone);
      }
    }
    const notes=[587.33,880,1108.73,739.99,659.26,440,587.33,987.77,880,739.99,554.37,440];
    let step=0;
    function chime(){
      const start=ctx.currentTime,freq=notes[step++%notes.length];
      for(const ratio of [1,2.003,3.98]){
        const tone=ctx.createOscillator(),gain=ctx.createGain();
        tone.frequency.value=freq*ratio;
        gain.gain.setValueAtTime(0,start);
        gain.gain.linearRampToValueAtTime(.071/(ratio*ratio),start+.065);
        gain.gain.exponentialRampToValueAtTime(.00001,start+4.4/Math.sqrt(ratio));
        tone.connect(gain).connect(bus);voices.add(tone);
        tone.onended=()=>{voices.delete(tone);tone.disconnect();gain.disconnect()};
        tone.start(start);tone.stop(start+4.5);
      }
    }
    chime();timer=setInterval(chime,2800);
  };
}
