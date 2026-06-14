vim.filetype.add({
  filename = {
    ["radvd.conf"] = "radvd",
  },
  pattern = {
    [".*/radvd%.conf%.d/.*%.conf"] = "radvd",
  },
  extension = {
    radvd = "radvd",
  },
})
