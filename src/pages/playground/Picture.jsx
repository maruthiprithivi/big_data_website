// The cluster drawn from Python's snapshot. `before` is the previous snapshot, so new squares can append.
const plural = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;

export default function Picture({ kind, cluster, before }) {
  const name = kind === 'kafka' ? 'Kafka' : 'HDFS';
  if (!cluster) {
    return (
      <section className="playground-pic field" aria-label="Picture of the cluster">
        <h3>Your {name} cluster</h3>
        <p className="small">The picture appears when Python is ready.</p>
      </section>
    );
  }
  const broken = kind === 'kafka'
    ? cluster.topics.some(t => t.partitions.some(p => p.leader === null))
    : cluster.status !== 'HEALTHY';
  return (
    <section className={'playground-pic ' + (broken ? 'heat' : 'field')} aria-label="Picture of the cluster">
      <h3>Your {name} cluster</h3>
      {kind === 'kafka' ? <Kafka c={cluster} before={before} /> : <Hdfs c={cluster} before={before} />}
    </section>
  );
}

function Kafka({ c, before }) {
  let follow = false;
  let place = false;
  const topics = c.topics.map(t => {
    const old = before?.topics?.find(x => x.name === t.name);
    const groups = c.groups.filter(g => g.topic === t.name);
    return (
      <div className="playground-topic" key={t.name}>
        <h3>Topic {t.name}</h3>
        {t.partitions.map(p => {
          const had = old?.partitions[p.id]?.count ?? 0;
          const owners = groups.flatMap(g => g.members.filter(m => m.partitions.includes(p.id)).map(m => m.name));
          const marks = new Set(groups.map(g => g.committed[p.id]).filter(Boolean));
          const about = p.leader === null ? 'offline: no copy left'
            : `leader is broker ${p.leader}, ${p.isr.length === 1 ? 'the only copy' : `copies on ${[...p.isr].sort().join(', ')}`}`;
          return (
            <div className={p.leader === null ? 'playground-part off' : 'playground-part'} key={p.id}>
              <p>Partition {p.id}<span>{about}</span>{owners.length > 0 && <span>read by {owners.join(' and ')}</span>}</p>
              <div className="playground-track" role="img" aria-label={`Partition ${p.id} holds ${plural(p.count, 'event')}`}>
                {p.records.length === 0 && <em>Empty</em>}
                {p.records.map((o, i) => {
                  const mine = o === 'O02' && t.name === 'orders';
                  follow ||= mine;
                  place ||= marks.has(i + 1);
                  const cls = [mine && 'follow', i >= had && 'new', marks.has(i + 1) && 'at'].filter(Boolean).join(' ');
                  return <i key={i} className={cls} title={`offset ${i}, order ${o}`} style={{ animationDelay: `${Math.min(i, 20) * 15}ms` }}>{o.replace('O', '')}</i>;
                })}
              </div>
            </div>
          );
        })}
      </div>
    );
  });
  const key = [
    c.topics.some(t => t.partitions.some(p => p.count)) && 'Each square is one event, with its order number.',
    follow && 'White squares are order 02.',
    place && 'A white line marks the last committed event.',
  ].filter(Boolean);
  return (
    <>
      <ul className="playground-machines">
        {c.brokers.map(b => <li key={b.id} className={b.up ? '' : 'off'}>Broker {b.id}<small>{b.up ? 'Running' : 'Stopped'}</small></li>)}
      </ul>
      {c.topics.length === 0 && <p className="small">No topics yet. They appear here after a run.</p>}
      {topics}
      {key.length > 0 && <p className="small">{key.join(' ')}</p>}
    </>
  );
}

function Hdfs({ c, before }) {
  const f = c.files[0];
  let added = false;
  const nodes = c.nodes.map((n, k) => {
    const had = new Set(before?.nodes?.[k].blocks.map(b => b.n));
    return (
      <li key={n.name} className={n.up ? '' : 'off'}>
        {n.name}
        {n.blocks.map(b => {
          const isNew = Boolean(before) && !had.has(b.n);
          added ||= isNew;
          return <span key={b.n} className={isNew ? 'blk new' : 'blk'} title={`Block ${b.n}, ${b.mb} MB`} style={{ minHeight: 22 + 14 * b.mb }}>{b.n}</span>;
        })}
        <span className="small">{n.up ? `${n.mb} MB` : 'Stopped'}</span>
      </li>
    );
  });
  return (
    <>
      <ul className="playground-nodes">{nodes}</ul>
      <p className="small">
        {f ? `${f.path}: ${f.mb} MB in ${plural(f.blocks, 'block')}, ${plural(f.replication, 'copy', 'copies')} of each. The number on a square is its block.${added ? ' White squares were added by your last run.' : ''}`
          : 'No files yet. Blocks appear here after a run.'}
      </p>
      {f && <p className="small"><b>fsck says </b>{c.status}</p>}
    </>
  );
}
