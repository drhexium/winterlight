package io.github.drhexium.winterlight;

import android.app.PendingIntent;
import android.appwidget.*;
import android.content.*;
import android.widget.RemoteViews;

/** A wide tap target with a visible fullscreen control. No timer, network access or background activity launches. */
public final class ShowcaseWidget extends AppWidgetProvider {
    static boolean installed(Context c) {
        return AppWidgetManager.getInstance(c).getAppWidgetIds(
            new ComponentName(c, ShowcaseWidget.class)).length > 0;
    }

    @Override public void onReceive(Context context, Intent intent) {
        if (Intent.ACTION_MY_PACKAGE_REPLACED.equals(intent.getAction())) {
            AppWidgetManager manager = AppWidgetManager.getInstance(context);
            int[] ids = manager.getAppWidgetIds(new ComponentName(context, ShowcaseWidget.class));
            if (ids.length > 0) onUpdate(context, manager, ids);
        } else super.onReceive(context, intent);
    }

    @Override public void onUpdate(Context c, AppWidgetManager manager, int[] ids) {
        RemoteViews view = new RemoteViews(c.getPackageName(), R.layout.showcase);
        Intent open = new Intent(c, ShowcaseActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_NO_ANIMATION);
        view.setOnClickPendingIntent(R.id.open_showcase, PendingIntent.getActivity(c, 0,
            open, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT));
        manager.updateAppWidget(ids, view);
        WinterService.refresh();
    }

    @Override public void onDisabled(Context c) {
        WinterService.refresh();
    }
}
