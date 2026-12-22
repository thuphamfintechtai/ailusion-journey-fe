/**
 * Lộ trình đang chờ, nhớ trong trình duyệt để tải lại trang (hoặc mở lại sau khi điện thoại
 * đóng tab) thì quay về đúng chuyến đó. Lộ trình chạy ở máy chủ, ở đây chỉ giữ mã.
 */

const KEY = "ailusion.active-plan"
const OPEN_FORM_KEY = "ailusion.open-form"

export type ActivePlan = { userId: string; planId: string; threadId: string }

export function rememberPlan(plan: ActivePlan): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(plan))
  } catch {
    // Trình duyệt chặn lưu: tải lại trang thì mở chuyến đi từ danh sách bên trái.
  }
}

export function recallPlan(userId: string): ActivePlan | null {
  try {
    const plan = JSON.parse(localStorage.getItem(KEY) ?? "null") as ActivePlan
    return plan?.userId === userId && plan.planId && plan.threadId ? plan : null
  } catch {
    return null
  }
}

/** Bỏ nhớ, trừ khi trong lúc đó đã có lộ trình khác. */
export function forgetPlan(planId: string): void {
  try {
    if (localStorage.getItem(KEY)?.includes(planId))
      localStorage.removeItem(KEY)
  } catch {
    // như trên
  }
}

/** Bấm "Lập lộ trình" khi chưa đăng nhập: đăng nhập xong vẫn mở form. */
export function saveOpenForm(): void {
  try {
    sessionStorage.setItem(OPEN_FORM_KEY, "1")
  } catch {
    // như trên
  }
}

export function takeOpenForm(): boolean {
  try {
    const wanted = sessionStorage.getItem(OPEN_FORM_KEY) === "1"
    sessionStorage.removeItem(OPEN_FORM_KEY)
    return wanted
  } catch {
    return false
  }
}
