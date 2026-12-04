const toolMarks = {
  vscode: (
    <>
      <path d="m17.5 2 4.5 2.5v15L17.5 22 8 15.5 4.5 18 2 16.5v-9L4.5 6 8 8.5 17.5 2Z" fill="#007ACC" />
      <path d="m17.5 7-5.5 5 5.5 5 2-1.2V8.2L17.5 7ZM4.6 9.1v5.8L7.2 12 4.6 9.1Z" fill="#fff" />
    </>
  ),
  intellij: (
    <>
      <rect fill="#29264f" height="20" rx="4" width="20" x="2" y="2" />
      <path d="m4 8 3-4 3 2-3 4-3-2Z" fill="#ff5c69" />
      <path d="m17 16 4 2-2 4-4-2 2-4Z" fill="#ff8b45" />
      <path d="M8 8h2v8H8zM13 8h3v1.5h-1V15c0 1.1-.7 1.8-1.8 1.8-.8 0-1.4-.3-1.9-.8l1-1.2c.3.3.6.5.9.5.4 0 .6-.2.6-.7V9.5h-.8V8Z" fill="#fff" />
      <path d="M5 18h10v1.5H5z" fill="#9c87ff" />
    </>
  ),
  git: (
    <>
      <path d="M12 1.5 22.5 12 12 22.5 1.5 12 12 1.5Z" fill="#F05032" />
      <path d="M8 7.5v8m0-4h5m0 0v5m0-5 3-3" fill="none" stroke="#fff" strokeLinecap="round" strokeWidth="1.7" />
      <circle cx="8" cy="7.5" fill="#fff" r="1.4" />
      <circle cx="8" cy="15.5" fill="#fff" r="1.4" />
      <circle cx="13" cy="16.5" fill="#fff" r="1.4" />
      <circle cx="16" cy="8.5" fill="#fff" r="1.4" />
    </>
  ),
  github: (
    <path d="M12 .8C5.8.8.8 5.8.8 12c0 5 3.2 9.2 7.7 10.7.6.1.8-.2.8-.6v-2.1c-3.1.7-3.8-1.3-3.8-1.3-.5-1.3-1.3-1.6-1.3-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 .1.8 2.4 3.4 1.8.1-.7.4-1.2.7-1.5-2.5-.3-5.1-1.2-5.1-5.5 0-1.2.4-2.1 1.1-2.9-.1-.3-.5-1.4.1-2.9 0 0 .9-.3 3 .1.9-.2 1.8-.4 2.7-.4s1.8.1 2.7.4c2.1-.4 3-.1 3-.1.6 1.5.2 2.6.1 2.9.7.8 1.1 1.7 1.1 2.9 0 4.3-2.6 5.2-5.1 5.5.4.3.8 1 .8 2v3c0 .4.2.7.8.6 4.5-1.5 7.7-5.7 7.7-10.7 0-6.2-5-11.2-11.2-11.2Z" fill="#24292F" />
  ),
  compass: (
    <>
      <circle cx="12" cy="12" fill="none" r="9" stroke="#13AA52" strokeWidth="2" />
      <path d="m15.8 8.2-2.2 5.4-5.4 2.2 2.2-5.4 5.4-2.2Z" fill="#13AA52" />
      <circle cx="12" cy="12" fill="#fff" r="1.2" />
    </>
  ),
  postman: (
    <>
      <circle cx="12" cy="12" fill="#FF6C37" r="10" />
      <path d="m8 15.8 3.4-3.4m1.1-1.1 2.1-2.1m-5.1 4.7 3.1 1m-1.2-5.1 3.1 1" fill="none" stroke="#fff" strokeLinecap="round" strokeWidth="1.5" />
      <circle cx="11.4" cy="12.4" fill="#fff" r="1.2" />
    </>
  ),
}

function ToolIcon({ name }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      {toolMarks[name]}
    </svg>
  )
}

export default ToolIcon
