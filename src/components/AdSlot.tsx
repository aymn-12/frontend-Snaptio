"use client";

export function AdSlot({ width = "300", height = "250", adKey }: { width?: string, height?: string, adKey?: string }) {
  if (!adKey) {
    return (
      <div 
        className="flex items-center justify-center bg-muted/30 border border-dashed border-muted-foreground/30 rounded-xl my-4 text-muted-foreground/50 text-xs font-mono"
        style={{ width: `${width}px`, height: `${height}px`, minHeight: height }}
      >
        [Ad Slot: {width} x {height}]
      </div>
    );
  }

  const adHtml = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>body { margin: 0; padding: 0; background: transparent; display: flex; justify-content: center; align-items: center; height: 100vh; overflow: hidden; }</style>
      </head>
      <body>
        <script type="text/javascript">
          atOptions = {
            'key' : '${adKey}',
            'format' : 'iframe',
            'height' : ${height},
            'width' : ${width},
            'params' : {}
          };
        </script>
        <script type="text/javascript" src="https://www.highperformanceformat.com/${adKey}/invoke.js"></script>
      </body>
    </html>
  `;

  return (
    <div className="flex items-center justify-center my-4 overflow-hidden relative rounded-2xl bg-muted/20 border border-border/50">
      <iframe
        srcDoc={adHtml}
        width={width}
        height={height}
        frameBorder="0"
        scrolling="no"
        sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
        className="max-w-full"
        style={{ width: `${width}px`, height: `${height}px` }}
      />
    </div>
  );
}
