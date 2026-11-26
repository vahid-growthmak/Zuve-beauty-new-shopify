/*
 * Customer addresses (sections/main-addresses.liquid): country → state selects
 * and address deletion, using Shopify's shopify_common.js helpers.
 */
document.addEventListener("DOMContentLoaded", () => {
  const Shopify = window.Shopify
  if (!Shopify) return

  if (Shopify.CountryProvinceSelector) {
    document.querySelectorAll("[data-address-country]").forEach((select) => {
      new Shopify.CountryProvinceSelector(select.id, select.dataset.provinceId, {
        hideElement: select.dataset.provinceContainer,
      })
    })
  }

  document.querySelectorAll("[data-address-delete]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!window.confirm(button.dataset.confirm || "Delete this address?")) return
      if (Shopify.postLink) Shopify.postLink(button.dataset.addressDelete, { parameters: { _method: "delete" } })
    })
  })
})
