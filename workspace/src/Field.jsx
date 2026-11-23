import MicroSlats from './components/MicroSlats';

export default function Field() {
  return (
    <div className="sea">
      <MicroSlats
        preset="swell"
        color="#24dfbf"
        glintColor="#f1c45e"
        backgroundColor="#060d15"
        slatWidth={8}
        slatHeight={22}
        gap={3}
        roundness={0.75}
        scale={1.7}
        speed={0.32}
        direction={262}
        chop={0.4}
        stretch={0.08}
        glint={0.55}
        contrast={1.15}
        perspective={0.48}
        fog={0.62}
        interactive
        cursorStrength={0.7}
        cursorSize={48}
        swirl={0.2}
        trail={1.6}
        lean={0.28}
        intro
        introDuration={1.8}
      />
    </div>
  );
}
