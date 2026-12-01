/**
 * Champ que le visiteur ne voit pas et n'atteint pas au clavier : un robot, lui, le remplit, et son
 * message est écarté (src/app/api/demande).
 */
export function Piege() {
  return (
    <div className="piege" aria-hidden="true">
      <input type="text" name="site_web" tabIndex={-1} autoComplete="off" />
    </div>
  );
}
