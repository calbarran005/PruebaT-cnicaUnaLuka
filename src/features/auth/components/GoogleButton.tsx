import { loginWithGoogle } from "../actions";

export function GoogleButton() {
  return (
    <form action={loginWithGoogle}>
      <button
        type="submit"
        className="flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-line bg-surface text-sm font-bold hover:bg-canvas"
      >
        <span aria-hidden className="text-base font-extrabold text-[#4285F4]">G</span>
        Continuar con Google
      </button>
    </form>
  );
}
