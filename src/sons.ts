let audio: AudioContext | undefined

/** Sons curtos sintetizados, sem arquivos para baixar. */
export function tocar(tipo: 'certo' | 'errado' | 'fim') {
  try {
    audio ??= new AudioContext()
    const notas = { certo: [660, 880], errado: [220, 175], fim: [523, 659, 784, 1047] }[tipo]
    const t = audio.currentTime
    notas.forEach((f, i) => {
      const o = audio!.createOscillator()
      const g = audio!.createGain()
      const inicio = t + i * 0.1
      o.type = tipo === 'errado' ? 'triangle' : 'sine'
      o.frequency.value = f
      g.gain.setValueAtTime(0.0001, inicio)
      g.gain.exponentialRampToValueAtTime(0.12, inicio + 0.02)
      g.gain.exponentialRampToValueAtTime(0.0001, inicio + 0.18)
      o.connect(g).connect(audio!.destination)
      o.start(inicio)
      o.stop(inicio + 0.2)
    })
  } catch { /* aparelho sem áudio */ }
}
