package io.github.drhexium.winterlight;

import android.app.PendingIntent;
import android.appwidget.*;
import android.content.*;
import android.widget.RemoteViews;

/** A transparent tap target. No timer, network access or background activity launches. */
public final class ShowcaseWidget extends AppWidgetProvider {
    static boolean installed(Context c) {
        return AppWidgetManager.getInstance(c).getAppWidgetIds(
            new ComponentName(c, ShowcaseWidget.class)).length > 0;
    }

    @Override public void onUpdate(Context c, AppWidgetManager manager, int[] ids) {
        RemoteViews view = new RemoteViews(c.getPackageName(), R.layout.showcase);
        Intent open = new Intent(c, ShowcaseActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        view.setOnClickPendingIntent(R.id.open_showcase, PendingIntent.getActivity(c, 0,
            open, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT));
        manager.updateAppWidget(ids, view);
        WinterService.refresh();
    }

    @Override public void onDisabled(Context c) {
        WinterService.refresh();
    }
}
