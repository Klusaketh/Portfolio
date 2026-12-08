export default function SectionHead({ tag, title }) {
  return (
    <div className="section-head reveal">
      <span className="tag"><i className="dot" />{tag}</span>
      <h2 className="section-title">
        {title.map((line, i) => <span key={line}>{line}{i < title.length - 1 && <br />}</span>)}
      </h2>
    </div>
  )
}
